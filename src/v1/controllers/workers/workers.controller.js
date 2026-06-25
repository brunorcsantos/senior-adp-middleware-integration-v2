const WorkersService = require("../../services/workers/workers.service");

class WorkerController {
   constructor() {
      this.workersService = new WorkersService();
   }

   async getWorkers(req, res) {
      try {
         const response = await this.workersService.intagradeWorkers();
         return res.json(response);
      } catch (error) {
         return res
            .status(error.status || 500)
            .json({ message: error.message || "Erro ao integrar os trabalhadores." });
      }
   }
}

module.exports = new WorkerController();
