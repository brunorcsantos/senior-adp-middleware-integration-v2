const https = require("https");

const Configs = require("../../configs");

const httpsAgent = new https.Agent({
   cert: Configs.adp.CERT_CER,
   key: Configs.adp.CERT_KEY,
});

module.exports = httpsAgent;
