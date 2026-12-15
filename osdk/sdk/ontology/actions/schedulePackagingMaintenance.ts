import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePackagingMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: true;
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
    isMaintenanceDue: {
      displayName: 'IsMaintenanceDue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastOperationalDate: {
      displayName: 'LastOperationalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineIdentifier: {
      displayName: 'LineIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledMaintenanceDate: {
      displayName: 'ScheduledMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throughputUnitsPerHour: {
      displayName: 'ThroughputUnitsPerHour';
      multiplicity: false;
      nullable: false;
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
   * Creates or updates a maintenance schedule entry for a filling/packaging line, setting the scheduled maintenance date and updating the maintenance-due status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMaintenanceDue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastOperationalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly scheduledMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly throughputUnitsPerHour: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a maintenance schedule entry for a filling/packaging line, setting the scheduled maintenance date and updating the maintenance-due status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePackagingMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePackagingMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a maintenance schedule entry for a filling/packaging line, setting the scheduled maintenance date and updating the maintenance-due status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [equipmentId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMaintenanceDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastOperationalDate]
 * @param {ActionParam.PrimitiveType<"string">} lineIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledMaintenanceDate
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"integer">} throughputUnitsPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePackagingMaintenance extends ActionDefinition<schedulePackagingMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePackagingMaintenance';
    description: 'Creates or updates a maintenance schedule entry for a filling/packaging line, setting the scheduled maintenance date and updating the maintenance-due status.';
    displayName: 'Schedule Packaging Line Maintenance';
    modifiedEntities: {
      PackagingLineSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePackagingMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-packaging-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-packaging-maintenance';

    signatures: schedulePackagingMaintenance.Signatures;
  };
  apiName: 'schedulePackagingMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-packaging-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePackagingMaintenance: schedulePackagingMaintenance = {
  apiName: 'schedulePackagingMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-packaging-maintenance',
  osdkMetadata: $osdkMetadata,
};
