const fs = require("fs");
const path = require("path");

class Configs {
   constructor() {
      this.update();
   }

   update() {
      let certPath = path.resolve(__dirname, "../VEILING SENIOR.cer");
      let keyPath = path.resolve(__dirname, "../companyname_auth.key");

      if (process.env.CERT_CRT) {
         certPath = process.env.CERT_CRT;
      }

      if (process.env.CERT_KEY) {
         keyPath = process.env.CERT_KEY;
      }

      // Lendo certificados (se existirem)
      const cert = fs.existsSync(certPath) ? fs.readFileSync(certPath) : null;
      const key = fs.existsSync(keyPath) ? fs.readFileSync(keyPath) : null;

      this.NODE_ENV = process.env.NODE_ENV || "production";
      this.PORT = process.env.PORT || 5000;
      this.HTTPS = process.env.HTTPS == "S" ? "S" : "N";

      this.adp = {
         CERT_KEY: key,
         CERT_CER: cert,
         CLIENT_ID: process.env.CLIENT_ID,
         CLIENT_SECRET: process.env.CLIENT_SECRET,
         URL_ADP: this.formatUrl(process.env.URL_ADP || ""),
         LIMITE_ENVIO: parseInt(!isNaN(process.env.LIMITE_ENVIO) ? process.env.LIMITE_ENVIO : 100),
         BATCH_SIZE: parseInt(!isNaN(process.env.BATCH_SIZE) ? process.env.BATCH_SIZE : 1),
      };

      this.g5 = {
         URL_G5: this.formatUrl(process.env.URL_G5 || ""),
         MODULO_G5: process.env.MODULO_G5,
         USUARIO_G5: process.env.USUARIO_G5,
         SENHA_G5: process.env.SENHA_G5,
         WEB_SERVICE_G5: process.env.WEB_SERVICE_G5,
      };
   }

   formatUrl(url) {
      if (url && url.endsWith("/")) return url.slice(0, -1);
      return url;
   }
}

// Exportamos a classe, não a instância, para o Manager controlar
module.exports = new Configs();
