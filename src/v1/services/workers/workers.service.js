const axios = require("axios");
const ADPService = require("../adp/adp.service");
const WorkerMapper = require("../../mappers/workers/worker.mapper");
const DepartmentMapper = require("../../mappers/workers/department.mapper");
const LeaveMapper = require("../../mappers/workers/leave.mapper");
const CadastroWorkersService = require("../g5/cadastro-workers.service");
const uuid = require("uuid");
const configs = require("../../../configs");
// const teste = require("../g5/teste.json");

class WorkersService {
   constructor() {
      this.aDPService = new ADPService();
      this.cadastroWorkersService = new CadastroWorkersService();
      this.api = axios;
   }

   async intagradeWorkers() {
      const uuidso = uuid.v6();
      const top = configs.adp.LIMITE_ENVIO || 100;
      const batchSize = configs.adp.BATCH_SIZE || 1;
      const tokenAccess = await this.aDPService.getToken();
      const accessToken = tokenAccess.access_token;

      const totalDepartments = await this.integrateDepartments(accessToken, uuidso, top, batchSize);
      const workerSummary = await this.integrateWorkers(accessToken, uuidso, top, batchSize);

      return {
         message: "Integração concluída com sucesso",
         uuidso,
         totalWorkers: workerSummary.totalWorkers,
         totalDepartments,
         totalLeaves: workerSummary.totalLeaves,
      };
   }

   async integrateDepartments(accessToken, uuidso, top, batchSize) {
      return this.processPaginatedBatches({
         top,
         batchSize,
         fetchPage: (skip, limit) =>
            this.aDPService.getOrganizationDepartments(accessToken, skip, limit),
         extractItems: (result) => result.organizationDepartments || [],
         processItems: async (departments) => {
            const tadpdep = departments.map(DepartmentMapper.toTable);

            if (tadpdep.length === 0) {
               return 0;
            }

            await this.cadastroWorkersService.sendSoap({ tadpdep }, uuidso);
            return tadpdep.length;
         },
      });
   }

   async integrateWorkers(accessToken, uuidso, top, batchSize) {
      let totalWorkers = 0;
      let totalLeaves = 0;
      const processedAssociateOIDs = new Set();
      const sentLeaveKeys = new Set();

      await this.processPaginatedBatches({
         top,
         batchSize,
         fetchPage: (skip, limit) => this.aDPService.getWorkers(accessToken, skip, limit),
         extractItems: (result) => result.workers || [],
         processItems: async (workersBatch) => {
            if (!Array.isArray(workersBatch) || workersBatch.length === 0) {
               return 0;
            }

            const tadptra = workersBatch.map(WorkerMapper.toTable);
            const tadpafa = await this.fetchLeavesForWorkers(
               accessToken,
               workersBatch,
               top,
               batchSize,
               processedAssociateOIDs,
               sentLeaveKeys,
            );

            await this.sendWorkersBatch(tadptra, uuidso);
            await this.sendLeavesBatch(tadpafa, uuidso);

            totalWorkers += tadptra.length;
            totalLeaves += tadpafa.length;

            return tadptra.length;
         },
      });

      return { totalWorkers, totalLeaves };
   }

   async sendWorkersBatch(tadptra, uuidso) {
      if (!Array.isArray(tadptra) || tadptra.length === 0) {
         return;
      }

      await this.cadastroWorkersService.sendSoap({ tadptra }, uuidso);
   }

   async sendLeavesBatch(tadpafa, uuidso) {
      if (!Array.isArray(tadpafa) || tadpafa.length === 0) {
         return;
      }

      await this.cadastroWorkersService.sendSoap({ tadpafa }, uuidso);
   }

   async fetchLeavesForWorkers(
      accessToken,
      workersBatch,
      top,
      concurrency,
      processedAssociateOIDs = new Set(),
      sentLeaveKeys = new Set(),
   ) {
      const leaves = [];
      const uniqueWorkers = this.getUnprocessedWorkersByAssociateOID(
         workersBatch,
         processedAssociateOIDs,
      );
      const workerChunks = this.chunkArray(uniqueWorkers, concurrency);

      for (const chunk of workerChunks) {
         const chunkLeaves = await Promise.all(
            chunk.map((worker) =>
               this.fetchLeavesByAssociateOID(accessToken, worker?.associateOID, top),
            ),
         );

         chunkLeaves.forEach((workerLeaves) => {
            leaves.push(...workerLeaves);
         });
      }

      return this.deduplicateLeaves(leaves, sentLeaveKeys);
   }

   async fetchLeavesByAssociateOID(accessToken, associateOID, top) {
      if (!associateOID) {
         return [];
      }

      const workerLeavesEntries = await this.collectPaginatedItems({
         top,
         batchSize: 1,
         fetchPage: (skip, limit) =>
            this.aDPService.getWorkerLeaves(accessToken, associateOID, skip, limit),
         extractItems: (result) => result.workerLeaves || [],
      });

      return workerLeavesEntries.flatMap((entry) => LeaveMapper.toTables(entry, associateOID));
   }

   async collectPaginatedItems(params) {
      const items = [];

      await this.processPaginatedBatches({
         ...params,
         processItems: async (pageItems) => {
            items.push(...pageItems);
            return pageItems.length;
         },
      });

      return items;
   }

   async processPaginatedBatches({ top, batchSize, fetchPage, extractItems, processItems }) {
      let skip = 0;
      let totalProcessed = 0;

      while (true) {
         const requests = Array.from({ length: batchSize }, (_, index) =>
            fetchPage(skip + index * top, top),
         );
         const responses = await Promise.all(requests);

         for (const response of responses) {
            const items = extractItems(response);

            if (!Array.isArray(items) || items.length === 0) {
               return totalProcessed;
            }

            totalProcessed += await processItems(items);

            if (items.length < top) {
               return totalProcessed;
            }
         }

         skip += batchSize * top;
      }
   }

   chunkArray(items, chunkSize) {
      const safeChunkSize = Math.max(chunkSize || 1, 1);
      const chunks = [];

      for (let index = 0; index < items.length; index += safeChunkSize) {
         chunks.push(items.slice(index, index + safeChunkSize));
      }

      return chunks;
   }

   getUnprocessedWorkersByAssociateOID(workers = [], processedAssociateOIDs = new Set()) {
      const uniqueWorkers = [];

      for (const worker of workers) {
         const associateOID = worker?.associateOID;

         if (!associateOID || processedAssociateOIDs.has(associateOID)) {
            continue;
         }

         processedAssociateOIDs.add(associateOID);
         uniqueWorkers.push(worker);
      }

      return uniqueWorkers;
   }

   deduplicateLeaves(leaves = [], seenKeys = new Set()) {
      const uniqueLeaves = [];

      for (const leave of leaves) {
         const key = [
            leave?.idwkr ?? "",
            leave?.assoid ?? "",
            leave?.itemid ?? "",
            leave?.datafa ?? "",
         ].join("|");

         if (seenKeys.has(key)) {
            continue;
         }

         seenKeys.add(key);
         uniqueLeaves.push(leave);
      }

      return uniqueLeaves;
   }
}

module.exports = WorkersService;
