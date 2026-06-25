const ADPMapperUtils = require("../shared/adp.mapper.utils");

class LeaveMapper {
   static toTables(workerLeavesEntry, associateOID = "") {
      const entry = workerLeavesEntry || {};
      const workerId = entry.workerID?.idValue ?? "";
      const resolvedAssociateOID = entry.associateOID ?? associateOID ?? "";

      return (entry.leaves || []).map((leave) => ({
         idwkr: workerId,
         assoid: resolvedAssociateOID,
         itemid: leave?.itemID ?? "",
         datafa: ADPMapperUtils.toBrDate(leave?.effectiveDateTime),
         durafa:
            leave?.leaveAbsence?.leaveDuration?.quantityValue ??
            leave?.leaveDuration?.quantityValue ??
            "",
         tipafa:
            leave?.leaveAbsence?.leaveTypeCode?.codeValue ?? leave?.leaveTypeCode?.codeValue ?? "",
         desafa:
            leave?.leaveAbsence?.leaveTypeCode?.shortName ??
            leave?.leaveTypeCode?.shortName ??
            "",
         datret: ADPMapperUtils.toBrDate(leave?.leaveReturn?.returnDateTime),
         stafa:
            leave?.leaveAbsence?.leaveStatus?.leaveStatusCode?.shortName ??
            leave?.leaveStatus?.leaveStatusCode?.shortName ??
            leave?.leaveStatusCode?.shortName ??
            "",
      }));
   }
}

module.exports = LeaveMapper;
