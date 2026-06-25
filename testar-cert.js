const fs = require("fs");
const crypto = require("crypto");

const certPath = "./VEILING SENIOR.cer";

const certPem = fs.readFileSync(certPath, "utf8");
const x509 = new crypto.X509Certificate(certPem);

console.log("Assunto (subject):", x509.subject);
console.log("Emissor (issuer):", x509.issuer);
console.log("Válido de:", x509.validFrom);
console.log("Válido até:", x509.validTo);
console.log("É autoassinado?:", x509.checkIssued(x509));

const now = new Date();
const validTo = new Date(x509.validTo);
const validFrom = new Date(x509.validFrom);

if (now > validTo) {
   console.log("❌ CERTIFICADO EXPIRADO em", x509.validTo);
} else if (now < validFrom) {
   console.log("❌ CERTIFICADO AINDA NÃO É VÁLIDO (começa em", x509.validFrom, ")");
} else {
   console.log("✅ Certificado dentro do prazo de validade.");
}

const certCount = (certPem.match(/-----BEGIN CERTIFICATE-----/g) || []).length;
console.log("Quantidade de certificados no arquivo .cer:", certCount, certCount === 1 ? "(só o certificado da empresa, sem cadeia/intermediário)" : "(inclui cadeia)");
