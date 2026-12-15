export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1103" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-110-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maltliquormanufacturingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1103" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malt Liquor & Malt Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of malt-liquor (beer) and malt manufacturing operations from grain intake through malting, mashing, fermentation, packaging, and quality inspection." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/malt-liquor-manufacturing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "MaltingProcess": "maltingProcessId",
  "FermentationVessel": "vesselId",
  "QualityInspection": "inspectionId",
  "ExciseClassification": "classificationId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "log-grain-intake": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "advance-malting-stage": {
    "objectType": "MaltingProcess",
    "primaryKey": "maltingProcessId"
  },
  "record-fermentation-reading": {
    "objectType": "FermentationVessel",
    "primaryKey": "vesselId"
  },
  "submit-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "classify-excise-category": {
    "objectType": "ExciseClassification",
    "primaryKey": "classificationId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
