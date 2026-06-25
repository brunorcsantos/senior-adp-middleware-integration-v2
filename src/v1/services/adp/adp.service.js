const axios = require("axios");
const Configs = require("../../../configs");
const httpsAgent = require("../../../libs/http/https-agente");
const ResponseException = require("../../../exceptions/response.exception");

class ADPService {
   constructor() {
      this.api = axios;
   }

   buildPaginatedParams(skip = 0, top = 100) {
      const params = {
         $top: top,
      };

      if (skip > 0) {
         params.$skip = skip;
      }

      return params;
   }

   async get(url, token, params = {}) {
      let response = null;

      try {
         response = await this.api({
            method: "GET",
            url: `${Configs.adp.URL_ADP}${url}`,
            headers: {
               Authorization: `Bearer ${token}`,
               "User-Agent": undefined,
               Accept: undefined,
            },
            params: params,
            httpsAgent: httpsAgent,
         });
      } catch (error) {
         return Promise.reject(
            new ResponseException(
               error?.response?.status ?? 400,
               error?.response?.data?.response?.applicationCode?.message ??
                  error?.response?.data?.confirmMessage?.applicationCode?.message ??
                  "Não foi possível consultar a API da ADP. Verifique os parâmetros e tente novamente.",
            ),
         );
      }

      return response.data;
   }

   async getToken() {
      let response = null;
      console.log("CLIENT_SECRET: " + Configs.adp.CLIENT_SECRET)
      console.log("CLIENT_ID: " + Configs.adp.CLIENT_ID)
      try {
         response = await this.api({
            method: "post",
            url: Configs.adp.URL_ADP + "/auth/oauth/v2/token",
            headers: {
               "Content-Type": "application/x-www-form-urlencoded",
               "User-Agent": undefined, // Isso instrui o Axios a não enviar este header
               Accept: undefined,
            },
            data: new URLSearchParams({
               grant_type: "client_credentials",
               client_id: Configs.adp.CLIENT_ID,
               client_secret: Configs.adp.CLIENT_SECRET,
            }),
            httpsAgent: httpsAgent,
         });
      } catch (error) {
         return Promise.reject(
            new ResponseException(
               400,
               "Não foi possível obter o token de acesso! verifique as credenciais e tente novamente.",
            ),
         );
      }

      return response.data;
   }

   async getWorkers(token, skip = 0, top = 100) {
      return this.get("/hr/v2/workers", token, this.buildPaginatedParams(skip, top));
   }

   async getOrganizationDepartments(token, skip = 0, top = 100) {
      return this.get(
         "/core/v1/organization-departments",
         token,
         this.buildPaginatedParams(skip, top),
      );
   }

   async getWorkerLeaves(token, associateOID, skip = 0, top = 100) {
      return this.get(
         `/hr/v2/workers/${associateOID}/leaves`,
         token,
         this.buildPaginatedParams(skip, top),
      );
   }
}

module.exports = ADPService;
