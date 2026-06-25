class ADPMapperUtils {
   static toBrDate(value) {
      if (!value || typeof value !== "string") {
         return "";
      }

      const [datePart] = value.split("T");
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);

      if (!match) {
         return "";
      }

      const [, year, month, day] = match;
      return `${day}/${month}/${year}`;
   }

   static toFlag(value) {
      return value ? "S" : "N";
   }
}

module.exports = ADPMapperUtils;
