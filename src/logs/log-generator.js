const fs = require("fs");
const path = require("path");

class Logger {
   constructor() {
      this.logDir = path.resolve(__dirname);
      this.pastDir = path.join(this.logDir, "past");
      this.logFile = path.join(this.logDir, "logs.txt");
      this.maxLines = 10000;
      this.lineCount = 0;
      this.ensureDirs();
      this.initLineCount();
   }

   ensureDirs() {
      if (!fs.existsSync(this.pastDir)) {
         fs.mkdirSync(this.pastDir, { recursive: true });
      }
   }

   initLineCount() {
      if (fs.existsSync(this.logFile)) {
         this.lineCount = fs.readFileSync(this.logFile, "utf8").split("\n").length - 1;
      } else {
         this.lineCount = 0;
      }
   }

   rotateLog() {
      if (fs.existsSync(this.logFile)) {
         const now = new Date();
         const dateStr = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}_${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}-${String(now.getSeconds()).padStart(2, "0")}`;
         const newName = path.join(this.pastDir, `logs_${dateStr}.txt`);
         fs.renameSync(this.logFile, newName);
         this.lineCount = 0;
      }
   }

   log(message) {
      if (this.lineCount >= this.maxLines) {
         this.rotateLog();
      }
      const now = new Date();
      const timestamp = now.toISOString();
      const logLine = `[${timestamp}] ${message}\n`;
      fs.appendFileSync(this.logFile, logLine);
      this.lineCount++;
   }

   logError(error) {
      let msg = "";
      if (error instanceof Error) {
         msg = `${error.name}: ${error.message}\n${error.stack}`;
      } else {
         msg = JSON.stringify(error);
      }
      this.log(msg);
   }
}

module.exports = new Logger();
