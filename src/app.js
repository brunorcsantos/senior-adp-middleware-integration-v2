const express = require("express");
const cors = require("cors");
const https = require("https");
const routes = require("./routes");
const logGenerator = require("./logs/log-generator");
const configs = require("./configs-manager").getConfigs();

class App {
   constructor() {
      this.server = express();
      this.server.disable("x-powered-by");
      this.cors = cors({ origin: true });
      this.server.use(express.json({ limit: "200mb" }));

      this.middlewares();
      this.routes();
      this.exceptionHandler();
      this.initializeDataServer();
   }

   start({ port }) {
      if (configs.HTTPS == "S") {
         const credentials = { key: configs.adp.CERT_KEY, cert: configs.adp.CERT_CER };

         const httpsServer = https.createServer(credentials, this.server);

         httpsServer.listen(port || 5000, () => {
            console.log(`Listen port ${configs.PORT || 5000}`);
            console.log(`Mode de execução: ${configs.NODE_ENV || "production"}`);
         });
      } else {
         this.server.disable("x-powered-by");
         this.server.listen(port || 5000);

         console.log(`Listen port ${configs.PORT || 5000}`);
         console.log(`Mode de execução: ${configs.NODE_ENV || "production"}`);
      }
   }

   middlewares() {
      this.server.use(express.json());
      this.server.use(express.urlencoded({ extended: false }));
   }

   routes() {
      this.server.use(routes);
   }

   initializeDataServer() {}

   exceptionHandler() {
      this.server.use((err, req, res, next) => {
         console.error(err.stack);
         logGenerator.logError(err);
         res.status(err.status || 500).json({
            error: true,
            message: err.message || "Erro interno no servidor",
         });
      });
   }
}

module.exports = App;
