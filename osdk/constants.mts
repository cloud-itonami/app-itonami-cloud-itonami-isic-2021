export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2021" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-202-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pesticideagrochemicalplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2021" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pesticide & Agrochemical Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for autonomous plant-operations coordination in pesticide and agrochemical manufacturing, covering formulation batches, mixing equipment, safety governance, and outbound shipment schedulin" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pesticide-agrochemical-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FormulationBatch": "batchId",
  "MixingEquipment": "equipmentId",
  "SafetyConcernFlag": "concernId",
  "ShipmentOrder": "shipmentId",
  "PackagingLineSchedule": "scheduleId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-formulation-batch": {
    "objectType": "FormulationBatch",
    "primaryKey": "batchId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "concernId"
  },
  "schedule-packaging-maintenance": {
    "objectType": "PackagingLineSchedule",
    "primaryKey": "scheduleId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "calibrate-mixing-equipment": {
    "objectType": "MixingEquipment",
    "primaryKey": "equipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
