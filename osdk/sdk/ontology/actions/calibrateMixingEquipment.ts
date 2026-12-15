import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateMixingEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capacityLiters: {
      displayName: 'CapacityLiters';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationDate: {
      displayName: 'LastCalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    maintenanceIntervalDays: {
      displayName: 'MaintenanceIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a calibration event for a mixing equipment unit, updating the last calibration date and resetting the operational status.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capacityLiters: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly maintenanceIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a calibration event for a mixing equipment unit, updating the last calibration date and resetting the operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateMixingEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateMixingEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a calibration event for a mixing equipment unit, updating the last calibration date and resetting the operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"integer">} capacityLiters
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibrationDate
 * @param {ActionParam.PrimitiveType<"integer">} [maintenanceIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateMixingEquipment extends ActionDefinition<calibrateMixingEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateMixingEquipment';
    description: 'Records a calibration event for a mixing equipment unit, updating the last calibration date and resetting the operational status.';
    displayName: 'Calibrate Mixing Equipment';
    modifiedEntities: {
      MixingEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateMixingEquipment.ParamsDefinition;
    rid: 'ri.action.calibrate-mixing-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-mixing-equipment';

    signatures: calibrateMixingEquipment.Signatures;
  };
  apiName: 'calibrateMixingEquipment';
  type: 'action';
  unsanitizedApiName: 'calibrate-mixing-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateMixingEquipment: calibrateMixingEquipment = {
  apiName: 'calibrateMixingEquipment',
  type: 'action',
  unsanitizedApiName: 'calibrate-mixing-equipment',
  osdkMetadata: $osdkMetadata,
};
