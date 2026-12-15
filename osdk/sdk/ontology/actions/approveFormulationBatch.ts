import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFormulationBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeIngredientConcentration: {
      displayName: 'ActiveIngredientConcentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Governor-approved action that marks a formulation batch as approved for downstream packaging and shipment, recording the decision in the audit ledger.
   */
  export interface Params {
    readonly activeIngredientConcentration: ActionParam.PrimitiveType<'double'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Governor-approved action that marks a formulation batch as approved for downstream packaging and shipment, recording the decision in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFormulationBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFormulationBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Governor-approved action that marks a formulation batch as approved for downstream packaging and shipment, recording the decision in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} activeIngredientConcentration
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [productionDate]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFormulationBatch extends ActionDefinition<approveFormulationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFormulationBatch';
    description: 'Governor-approved action that marks a formulation batch as approved for downstream packaging and shipment, recording the decision in the audit ledger.';
    displayName: 'Approve Formulation Batch';
    modifiedEntities: {
      FormulationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFormulationBatch.ParamsDefinition;
    rid: 'ri.action.approve-formulation-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-formulation-batch';

    signatures: approveFormulationBatch.Signatures;
  };
  apiName: 'approveFormulationBatch';
  type: 'action';
  unsanitizedApiName: 'approve-formulation-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFormulationBatch: approveFormulationBatch = {
  apiName: 'approveFormulationBatch',
  type: 'action',
  unsanitizedApiName: 'approve-formulation-batch',
  osdkMetadata: $osdkMetadata,
};
