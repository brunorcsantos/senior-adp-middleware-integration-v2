const https = require("https");
const crypto = require("crypto");

const Configs = require("../../configs");

const httpsAgent = new https.Agent({
   cert: Configs.adp.CERT_CER,
   key: Configs.adp.CERT_KEY,
   minVersion: "TLSv1.2",
   secureOptions: crypto.constants.SSL_OP_LEGACY_SERVER_CONNECT | crypto.constants.SSL_OP_ALLOW_UNSAFE_LEGACY_RENEGOTIATION,
});

module.exports = httpsAgent;