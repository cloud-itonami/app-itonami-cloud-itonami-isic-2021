import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFormulationBatch = defineObject({
  apiName: "FormulationBatch",
  displayName: "Formulation Batch",
  pluralDisplayName: "Formulation Batchs",
  description: "A production batch record for a pesticide or agrochemical product, tracking active-ingredient concentration, product type, and weight through the manufacturing lifecycle.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productType: str(),
    activeIngredientConcentration: dbl(),
    totalWeightKg: dbl(),
    productionDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMixingEquipment = defineObject({
  apiName: "MixingEquipment",
  displayName: "Mixing Equipment",
  pluralDisplayName: "Mixing Equipments",
  description: "A formulation or blending unit such as a blending tank or high-shear mixer, with maintenance and calibration tracking.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    capacityLiters: int(),
    lastCalibrationDate: ts(),
    isOperational: bool(),
    maintenanceIntervalDays: int(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during plant operations, covering worker safety, consumer safety, and environmental safety dimensions.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severityLevel: str(),
    concernCategory: str(),
    raisedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record linking finished product batches to delivery destinations.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationRegion: str(),
    estimatedWeightKg: dbl(),
    dispatchDate: ts(),
    isDispatched: bool(),
    carrierName: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackagingLineSchedule = defineObject({
  apiName: "PackagingLineSchedule",
  displayName: "Packaging Line Schedule",
  pluralDisplayName: "Packaging Line Schedules",
  description: "A maintenance and scheduling record for filling and packaging lines used in the agrochemical product pipeline.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    lineIdentifier: str(),
    scheduledMaintenanceDate: ts(),
    throughputUnitsPerHour: int(),
    isMaintenanceDue: bool(),
    lastOperationalDate: ts(),
    equipmentId: str(),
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
  description: "An append-only audit record capturing governance decisions, operator actions, and automated advisor recommendations.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    governanceVerdict: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchUsesEquipment = defineLink({
  apiName: "batchUsesEquipment",
  one: {
    object: objFormulationBatch,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMixingEquipment,
    metadata: {
      apiName: "batchRecords",
      displayName: "batchRecords",
      pluralDisplayName: "batchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchTriggersSafetyConcern = defineLink({
  apiName: "batchTriggersSafetyConcern",
  one: {
    object: objFormulationBatch,
    metadata: {
      apiName: "concernRecords",
      displayName: "concernRecords",
      pluralDisplayName: "concernRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "batchRecord",
      displayName: "batchRecord",
      pluralDisplayName: "batchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchFulfillsShipment = defineLink({
  apiName: "batchFulfillsShipment",
  one: {
    object: objFormulationBatch,
    metadata: {
      apiName: "shipmentRecords",
      displayName: "shipmentRecords",
      pluralDisplayName: "shipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "batchRecord",
      displayName: "batchRecord",
      pluralDisplayName: "batchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentScheduledOnLine = defineLink({
  apiName: "equipmentScheduledOnLine",
  one: {
    object: objMixingEquipment,
    metadata: {
      apiName: "scheduleRecords",
      displayName: "scheduleRecords",
      pluralDisplayName: "scheduleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingLineSchedule,
    metadata: {
      apiName: "equipmentRecord",
      displayName: "equipmentRecord",
      pluralDisplayName: "equipmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkConcernAuditedInLedger = defineLink({
  apiName: "concernAuditedInLedger",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "ledgerRecords",
      displayName: "ledgerRecords",
      pluralDisplayName: "ledgerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "concernRecord",
      displayName: "concernRecord",
      pluralDisplayName: "concernRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const actionApproveFormulationBatch = defineCreateObjectAction({
  objectType: objFormulationBatch,
  apiName: "approve-formulation-batch",
  displayName: "Approve Formulation Batch",
  description: "Governor-approved action that marks a formulation batch as approved for downstream packaging and shipment, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productType: reqStr(),
    activeIngredientConcentration: reqDbl(),
    totalWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raises a new safety concern flag against a batch or equipment, categorizing it by severity and safety dimension (worker, consumer, or environmental).",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severityLevel: reqStr(),
    concernCategory: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePackagingMaintenance = defineCreateObjectAction({
  objectType: objPackagingLineSchedule,
  apiName: "schedule-packaging-maintenance",
  displayName: "Schedule Packaging Line Maintenance",
  description: "Creates or updates a maintenance schedule entry for a filling/packaging line, setting the scheduled maintenance date and updating the maintenance-due status.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    lineIdentifier: reqStr(),
    scheduledMaintenanceDate: reqTs(),
    throughputUnitsPerHour: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Marks a shipment order as dispatched, recording the dispatch timestamp and carrier assignment in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    estimatedWeightKg: reqDbl(),
    dispatchDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateMixingEquipment = defineCreateObjectAction({
  objectType: objMixingEquipment,
  apiName: "calibrate-mixing-equipment",
  displayName: "Calibrate Mixing Equipment",
  description: "Records a calibration event for a mixing equipment unit, updating the last calibration date and resetting the operational status.",
  status: "active",
  parameterConfiguration: {
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    capacityLiters: reqInt(),
    lastCalibrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
