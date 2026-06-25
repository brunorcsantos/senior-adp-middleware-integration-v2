const Router = require("express");

const WorkerController = require("../controllers/workers/workers.controller");

const routes = new Router();

routes.post("/middleware/workers", (rea, res) => WorkerController.getWorkers(rea, res));

module.exports = routes;
