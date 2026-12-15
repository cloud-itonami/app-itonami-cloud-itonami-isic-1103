import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1103 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production batch tracked from grain intake through malting, mashing, fermentation, and packaging, carrying process parameters and quality evidence.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    grainIntakeDate: ts(),
    plannedVolumeLiters: dbl(),
    actualVolumeLiters: dbl(),
    status: str(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaltingProcess = defineObject({
  apiName: "MaltingProcess",
  displayName: "Malting Process",
  pluralDisplayName: "Malting Processes",
  description: "A malting sub-process record covering steeping, germination, and kilning stages for a given batch.",
  primaryKeyPropertyApiName: "maltingProcessId",
  titlePropertyApiName: "maltingProcessId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maltingProcessId: str(),
    steepingHours: int(),
    germinationTempCelsius: dbl(),
    kilningTempCelsius: dbl(),
    extractYieldPercent: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFermentationVessel = defineObject({
  apiName: "FermentationVessel",
  displayName: "Fermentation Vessel",
  pluralDisplayName: "Fermentation Vessels",
  description: "A fermentation tank record tracking yeast activity, temperature, pressure, and diacetyl levels during fermentation.",
  primaryKeyPropertyApiName: "vesselId",
  titlePropertyApiName: "vesselId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vesselId: str(),
    yeastStrain: str(),
    fermentationTempCelsius: dbl(),
    pressureBar: dbl(),
    diacetylPpm: dbl(),
    microbialLoadCfml: int(),
    lastReadingAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A quality inspection record for a batch covering ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity checks.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    abvPercent: dbl(),
    ibuValue: int(),
    diacetylPpm: dbl(),
    microbialLoadCfml: int(),
    extractYieldPercent: dbl(),
    fillQuantityLiters: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExciseClassification = defineObject({
  apiName: "ExciseClassification",
  displayName: "Excise Classification",
  pluralDisplayName: "Excise Classifications",
  description: "A record of national or federal excise-tax classification assigned to a batch, managed exclusively by human tax authorities.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    jurisdiction: str(),
    exciseCategory: str(),
    taxRatePercent: dbl(),
    classifiedAt: ts(),
    isFinal: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording a governed action, its actor, timestamp, and outcome.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionName: str(),
    actorId: str(),
    occurredAt: ts(),
    outcome: str(),
    evidenceHash: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsMaltingProcess = defineLink({
  apiName: "batchContainsMaltingProcess",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "maltingProcesses",
      displayName: "maltingProcesses",
      pluralDisplayName: "maltingProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaltingProcess,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchFermentedInVessel = defineLink({
  apiName: "batchFermentedInVessel",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "fermentationVessels",
      displayName: "fermentationVessels",
      pluralDisplayName: "fermentationVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFermentationVessel,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasQualityInspection = defineLink({
  apiName: "batchHasQualityInspection",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "qualityInspections",
      displayName: "qualityInspections",
      pluralDisplayName: "qualityInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasExciseClassification = defineLink({
  apiName: "batchHasExciseClassification",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "exciseClassifications",
      displayName: "exciseClassifications",
      pluralDisplayName: "exciseClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExciseClassification,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkActionRecordedInLedger = defineLink({
  apiName: "actionRecordedInLedger",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionLogGrainIntake = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-grain-intake",
  displayName: "Log Grain Intake",
  description: "Records the receipt of raw grain for a new production batch, setting status to intake and capturing the intake timestamp.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    grainIntakeDate: reqTs(),
    plannedVolumeLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMaltingStage = defineCreateObjectAction({
  objectType: objMaltingProcess,
  apiName: "advance-malting-stage",
  displayName: "Advance Malting Stage",
  description: "Transitions a malting process from steeping to germination or from germination to kilning, recording the stage timestamp.",
  status: "active",
  parameterConfiguration: {
    maltingProcessId: reqStr(),
    steepingHours: reqInt(),
    germinationTempCelsius: reqDbl(),
    kilningTempCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFermentationReading = defineCreateObjectAction({
  objectType: objFermentationVessel,
  apiName: "record-fermentation-reading",
  displayName: "Record Fermentation Reading",
  description: "Appends a sensor reading (temperature, pressure, diacetyl, microbial load) to the fermentation vessel record.",
  status: "active",
  parameterConfiguration: {
    vesselId: reqStr(),
    yeastStrain: reqStr(),
    fermentationTempCelsius: reqDbl(),
    pressureBar: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "submit-quality-inspection",
  displayName: "Submit Quality Inspection",
  description: "Creates a quality inspection record with ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity measurements.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    abvPercent: reqDbl(),
    ibuValue: reqInt(),
    diacetylPpm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyExciseCategory = defineCreateObjectAction({
  objectType: objExciseClassification,
  apiName: "classify-excise-category",
  displayName: "Classify Excise Category",
  description: "Assigns or updates the national/federal excise-tax classification for a batch. Restricted to human tax authorities.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    jurisdiction: reqStr(),
    exciseCategory: reqStr(),
    taxRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording the action, actor, timestamp, outcome, and evidence hash.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionName: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
