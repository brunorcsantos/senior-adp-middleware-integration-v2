const ADPMapperUtils = require("../shared/adp.mapper.utils");

class WorkerMapper {
   static toTable(worker) {
      const w = worker || {};
      const workerId = w.workerID?.idValue || "N/A";
      const associateOID = w.associateOID || "N/A";

      //tadptra
      return {
         // Tabela: USU_TADPTRA (Dados Pessoais e Raiz)
         idwkr: workerId,
         assoid: associateOID,
         nomleg: w.person?.legalName?.formattedName ?? "",
         nicnam: w.person?.legalName?.nickName ?? "",
         nompre: w.person?.preferredName?.formattedName ?? "",
         datnas: ADPMapperUtils.toBrDate(w.person?.birthDate),
         genero: w.person?.genderCode?.codeValue ?? "",
         estciv: w.person?.maritalStatusCode?.codeValue ?? "",
         civcur: w.person?.maritalStatusCode?.shortName ?? "",
         codesc: w.person?.highestEducationLevelCode?.codeValue ?? "",
         escola: w.person?.highestEducationLevelCode?.shortName ?? "",
         incato: ADPMapperUtils.toFlag(w.person?.disabledIndicator),
         studan: ADPMapperUtils.toFlag(w.person?.studentIndicator),
         nascid: w.person?.birthPlace?.cityName ?? "",
         nasest: w.person?.birthPlace?.countrySubdivisionLevel1?.codeValue ?? "",
         nassub: w.person?.birthPlace?.countrySubdivisionLevel1?.subdivisionType ?? "",
         naspai: w.person?.birthPlace?.countryCode ?? "",
         nasfor: w.person?.birthPlace?.formattedBirthPlace ?? "",
         racape: w.person?.raceCode?.shortName ?? "",
         nacion: w.person?.citizenshipCountryCodes?.shortName ?? "",
         datadm: ADPMapperUtils.toBrDate(w.workerDates?.originalHireDate),
         trabst: w.workerDates?.workerStatus?.statusCode?.shortName ?? "",
         tradat: ADPMapperUtils.toBrDate(w.workerDates?.workerStatus?.effectiveDate),
         jsonda: JSON.stringify(w),

         tadpalt: (w.alternateIDs || []).map((alt) => ({
            idwkr: workerId,
            tipald: alt.idValue ?? "",
            valald: alt.schemeCode.shortName ?? "",
            jsonda: JSON.stringify(alt),
         })),

         // Tabela: USU_TADPDOC (Todos os IDs Governamentais)
         tadpdoc: (w.person?.governmentIDs || []).map((doc) => ({
            idwkr: workerId,
            numdoc: doc?.idValue ?? "",
            tipdoc: doc?.nameCode?.codeValue ?? "",
            valdoc: doc?.nameCode?.shortName ?? "",
            orgdoc: doc?.issuingParty?.codeValue ?? "",
            paisdc: doc?.issuingCountryCode ?? "",
            stacod: ADPMapperUtils.toBrDate(doc?.statusCode?.effectiveDate),
            expdat: ADPMapperUtils.toBrDate(doc?.expirationDate),
            jsonda: JSON.stringify(doc),
         })),

         // Tabela: USU_TADPCOM (Endereços Completos)
         tadpend: {
            idwkr: workerId,
            lograd: w.person?.legalAddress?.lineOne ?? "",
            logra2: w.person?.legalAddress?.lineTwo ?? "",
            logra3: w.person?.legalAddress?.lineThree ?? "",
            cidade: w.person?.legalAddress?.cityName ?? "",
            estado: w.person?.legalAddress?.countrySubdivisionLevel1?.codeValue ?? "",
            subdiv: w.person?.legalAddress?.countrySubdivisionLevel1?.subdivisionType ?? "",
            paiscd: w.person?.legalAddress?.countryCode ?? "",
            postal: w.person?.legalAddress?.postalCode ?? "",
            numero: w.person?.legalAddress?.buildingNumber ?? "",
            bairro: w.person?.legalAddress?.blockName ?? "",
            ruanom: w.person?.legalAddress?.streetName ?? "",
            ruatip: w.person?.legalAddress?.streetTypeCode?.shortName ?? "",
            unidad: w.person?.legalAddress?.unit ?? "",
            tipend: w.person?.legalAddress?.usageCode?.codeValue ?? "",
            jsonda: JSON.stringify(w.person?.legalAddress),
         },

         // Tabela: USU_TADPCOM (E-mails, Telefones, Redes Sociais)
         tadpcom: [
            ...(w.person?.businessCommunication?.emails || []).map((e) => ({
               idwkr: workerId,
               tipcom: "EMAIL_BUSINESS",
               valcom: e.emailUri ?? "",
               catcom: e.itemID ?? "",
               jsonda: JSON.stringify(e),
            })),
            ...(w.person?.communication?.emails || []).map((e) => ({
               idwkr: workerId,
               tipcom: "EMAIL",
               valcom: e.emailUri ?? "",
               catcom: e.itemID ?? "",
               jsonda: JSON.stringify(e),
            })),
            ...(w.person?.communication?.landlines || []).map((t) => ({
               idwkr: workerId,
               tipcom: "FIXO",
               valcom: t.formattedNumber ?? "",
               catcom: t.itemID ?? "",
               jsonda: JSON.stringify(t),
            })),
            ...(w.person?.communication?.mobiles || []).map((m) => ({
               idwkr: workerId,
               tipcom: "CELULAR",
               valcom: m.formattedNumber ?? "",
               catcom: m.itemID ?? "",
               jsonda: JSON.stringify(m),
            })),
         ],

         // Tabela: USU_TAPDLOC (Dados de Trabalho/Assignment)
         tadploc: (w.workAssignments || []).map((wa) => ({
            idwkr: workerId,
            idasgn: wa?.assignmentID ?? "",
            codcar: wa?.jobCode?.codeValue ?? "",
            titcar: wa?.jobTitle ?? "",
            tipemp: wa?.workerTypeCode?.codeValue ?? "",
            codpos: wa?.positionID ?? "",
            setor: wa?.organizationalUnits?.[0]?.nameCode?.shortName ?? "",
            gestor: wa?.reportsTo?.[0]?.workerID?.idValue ?? "",
            jornad: wa?.standardHours?.fullTimeEquivalent ?? "",
            estdep: wa?.assignmentStatus?.externalCode?.codeValue ?? "",
            jsonda: JSON.stringify(wa),
         })),
      };
   }
}

module.exports = WorkerMapper;
