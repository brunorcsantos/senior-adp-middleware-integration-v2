class ConversorXML {
   xmlConverterToObject(xml) {
      // Remove espaços, quebras de linha e tabs entre tags
      xml = xml
         .trim()
         .replace(/\r?\n|\r/g, "")
         .replace(/\>\s+\</g, "><");

      const parse = (xml) => {
         const obj = {};

         // Expressão para encontrar tags: <tag>value</tag>
         const tagPattern = /<([^>]+)>(.*?)<\/\1>/g;
         let match;

         while ((match = tagPattern.exec(xml)) !== null) {
            let tag = match[1];
            let content = match[2].trim();

            // Verifica se há tags internas (recursividade)
            if (/<[^>]+>.*<\/[^>]+>/.test(content)) {
               content = parse(content);
            }

            // Se a tag já existe, transforma em array
            if (obj.hasOwnProperty(tag)) {
               if (!Array.isArray(obj[tag])) {
                  obj[tag] = [obj[tag]];
               }
               obj[tag].push(content);
            } else {
               obj[tag] = content;
            }
         }

         return obj;
      };

      return parse(xml);
   }

   jsonToXml(obj, rootName = "root") {
      const buildXml = (obj, nodeName) => {
         if (typeof obj !== "object" || obj === null) {
            return `<${nodeName}>${obj !== undefined ? obj : ""}</${nodeName}>`;
         }

         if (Array.isArray(obj)) {
            return obj.map((item) => buildXml(item, nodeName)).join("");
         }

         let xml = `<${nodeName}>`;
         for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
               obj[key] = this.escapeEntradaParams(obj[key]);
               xml += buildXml(obj[key], key);
            }
         }
         xml += `</${nodeName}>`;
         return xml;
      };

      return buildXml(obj, rootName);
   }

   /**
    * Método que trata e escapa os parâmetros da entrada XML
    * Substitui os caracteres especiais < e > por &lt; e &gt;
    * @param {Object} input - objeto contendo prEntrada
    * @returns {Object} - objeto com prEntrada escapado
    */
   escapeEntradaParams(value) {
      if (typeof value === "string") {
         // Verifica se a string está no formato <key=value><key2=value2>...
         const customFormat = /^<\w+=(\w|\d|[.|,|;])+>$/;
         if (customFormat.test(value)) {
            return value;
         }
         // Verifica se contém < ou >
         if (/[<>]/.test(value)) {
            return value.split("<").join("&lt;").split(">").join("&gt;");
         }
      }

      return value;
   }
}

module.exports = ConversorXML;
