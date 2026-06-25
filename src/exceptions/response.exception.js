const logger = require("../logs/log-generator");

class ResponseException extends Error {
   constructor(status, message, errorLog, info, classe, options, lineNumber) {
      super(message, options, lineNumber);
      this.status = status;
      this.info = info;
      this.classe = classe;
      this.errorLog = errorLog?.errorLog ? errorLog.errorLog : errorLog;
      if (errorLog) {
         logger.logError(this);
         console.error(this);
      }
   }
}

module.exports = ResponseException;
