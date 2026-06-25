const ResponseException = require("./response.exception");

class BadRequestException extends ResponseException {
   constructor(status, message, errorLog, info, classe, options, lineNumber) {
      super(message, options, lineNumber);
      this.status = status;
      this.info = info;
      this.classe = classe;
      this.errorLog = errorLog?.errorLog ? errorLog.errorLog : errorLog;
      if (errorLog) console.error(this);
   }
}

module.exports = BadRequestException;
