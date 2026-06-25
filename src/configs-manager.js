require("dotenv").config();
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const Configs = require("./configs");

const ENV_PATH = path.resolve(__dirname, "../.env");

class ConfigManager {
   constructor() {
      this.configInstance = Configs;
      this.debounceTimer = null;
      this.setupWatcher();
   }

   setupWatcher() {
      if (!fs.existsSync(ENV_PATH)) return;

      fs.watchFile(ENV_PATH, (curr, prev) => {
         if (curr.mtime !== prev.mtime) {
            console.log("🔔 .env alterado. Recarga programada para daqui a 1 minuto...");

            if (this.debounceTimer) clearTimeout(this.debounceTimer);

            this.debounceTimer = setTimeout(() => {
               this.reload();
            }, 60000);
         }
      });
   }

   reload() {
      try {
         // 1. Força o recarregamento do arquivo para o process.env
         const envContent = fs.readFileSync(ENV_PATH);
         const newConfig = dotenv.parse(envContent);

         for (const key in newConfig) {
            process.env[key] = newConfig[key];
         }

         // 2. Comanda a instância de Configs a se atualizar com os novos process.env
         this.configInstance.update();

         console.log("✅ [ConfigManager] Variáveis e certificados recarregados.");
      } catch (err) {
         console.error("❌ [ConfigManager] Erro ao recarregar:", err);
      }
   }

   getConfigs() {
      return this.configInstance;
   }
}

module.exports = new ConfigManager();
