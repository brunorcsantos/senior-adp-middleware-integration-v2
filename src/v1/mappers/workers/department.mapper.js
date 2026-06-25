const ADPMapperUtils = require("../shared/adp.mapper.utils");

class DepartmentMapper {
   static toTable(department) {
      const d = department || {};

      return {
         coddep: d.departmentCode?.codeValue ?? "",
         nomdep: d.departmentCode?.shortName ?? "",
         desdep: d.departmentDescription ?? "",
         codpai: d.parentDepartmentCode?.codeValue ?? "",
         nompai: d.parentDepartmentCode?.shortName ?? "",
         ativo: ADPMapperUtils.toFlag(d.activeIndicator),
         datvig: ADPMapperUtils.toBrDate(d.effectiveDate),
         codfil: d.assignedLocation?.nameCode?.codeValue ?? "",
         nomfil: d.assignedLocation?.nameCode?.shortName ?? "",
         codccu: (d.auxilliaryFields || []).find(f => f?.nameCode?.shortName === "Accounting Interface Code")?.stringValue ?? "",
         nomccu: d.departmentCode?.shortName ?? "",
      };
   }
}

module.exports = DepartmentMapper;
