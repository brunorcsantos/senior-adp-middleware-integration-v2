const Router = require("express");

const routes = new Router();

routes.use("/health", (req, res) => res.json({ message: "API ADP - Lobtec On" }));

routes.use("/v1", require("../v1/routes"));

module.exports = routes;
