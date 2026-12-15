import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logGrainIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualVolumeLiters: {
      displayName: 'ActualVolumeLiters';
      multiplicity: false;
      nullable: true;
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
    grainIntakeDate: {
      displayName: 'GrainIntakeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedVolumeLiters: {
      displayName: 'PlannedVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Records the receipt of raw grain for a new production batch, setting status to intake and capturing the intake timestamp.
   */
  export interface Params {
    readonly actualVolumeLiters?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grainIntakeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the receipt of raw grain for a new production batch, setting status to intake and capturing the intake timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logGrainIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logGrainIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the receipt of raw grain for a new production batch, setting status to intake and capturing the intake timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualVolumeLiters]
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grainIntakeDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"double">} plannedVolumeLiters
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logGrainIntake extends ActionDefinition<logGrainIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logGrainIntake';
    description: 'Records the receipt of raw grain for a new production batch, setting status to intake and capturing the intake timestamp.';
    displayName: 'Log Grain Intake';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logGrainIntake.ParamsDefinition;
    rid: 'ri.action.log-grain-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-grain-intake';

    signatures: logGrainIntake.Signatures;
  };
  apiName: 'logGrainIntake';
  type: 'action';
  unsanitizedApiName: 'log-grain-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logGrainIntake: logGrainIntake = {
  apiName: 'logGrainIntake',
  type: 'action',
  unsanitizedApiName: 'log-grain-intake',
  osdkMetadata: $osdkMetadata,
};
