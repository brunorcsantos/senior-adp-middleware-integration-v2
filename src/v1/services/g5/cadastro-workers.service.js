const soap = require("soap");
const uuid = require("uuid");
const ConversorXML = require("../../../libs/xml/conversor-xml");
const configs = require("../../../configs");
const ResponseException = require("../../../exceptions/response.exception");

class CadastroWorkersService {
   constructor() {
      this.conversorXML = new ConversorXML();
   }

   /**
    * Realiza uma requisição SOAP para o serviço especificado usando a biblioteca 'soap'
    * @param {string} wsdlUrl - URL do WSDL do serviço SOAP
    * @param {string} method - Método SOAP a ser chamado
    * @param {object} params - Parâmetros do método SOAP
    * @returns {Promise<any>} - Resposta do serviço SOAP
    */
   async sendSoap(payload, uuidso) {
      let webService = configs.g5.WEB_SERVICE_G5 || `com.lobtec.seniorx.integracaoWorkers.v2`;
      webService.replace(/\./g, "_");
      const wsdlUrl = `${configs.g5.URL_G5}/g5-senior-services/${configs.g5.MODULO_G5}_Sync${webService}?wsdl`;
      const normalizedPayload = Array.isArray(payload)
         ? {
              tadptra: payload,
              tadpdep: [],
              tadpafa: [],
           }
         : {
              tadptra: payload?.tadptra || [],
              tadpdep: payload?.tadpdep || [],
              tadpafa: payload?.tadpafa || [],
           };
      const body = {
         user: configs.g5.USUARIO_G5,
         password: configs.g5.SENHA_G5,
         encryption: 0,
         parameters: {
            ...normalizedPayload,
            uuidso: uuidso,
         },
      };

      return new Promise((resolve, reject) => {
         soap.createClient(wsdlUrl, (err, client) => {
            if (err) {
               return reject(
                  new ResponseException(500, `Erro ao criar cliente SOAP: ${err.message}`, err),
               );
            }
            client["cadastroWorkers"](body, (err, resp) => {
               if (err) {
                  return reject(
                     new ResponseException(500, `Erro ao chamar método SOAP: ${err.message}`, err),
                  );
               }

               if (resp?.result?.erroExecucao || resp?.result?.codret == null) {
                  return reject(
                     new ResponseException(
                        500,
                        resp?.result?.erroExecucao || "Erro desconhecido na execução do serviço G5",
                        resp?.result,
                     ),
                  );
               }

               if (resp?.result?.codret != 200) {
                  return reject(
                     new ResponseException(
                        resp.result?.codret || 500,
                        `Erro ao chamar método SOAP: ${resp.result?.msgret}`,
                     ),
                  );
               }

               resolve(resp);
            });
         });
      });
   }
}

module.exports = CadastroWorkersService;
