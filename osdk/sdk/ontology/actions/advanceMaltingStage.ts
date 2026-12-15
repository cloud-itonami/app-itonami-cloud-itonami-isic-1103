import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceMaltingStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    extractYieldPercent: {
      displayName: 'ExtractYieldPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    germinationTempCelsius: {
      displayName: 'GerminationTempCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kilningTempCelsius: {
      displayName: 'KilningTempCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    maltingProcessId: {
      displayName: 'MaltingProcessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    steepingHours: {
      displayName: 'SteepingHours';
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
   * Transitions a malting process from steeping to germination or from germination to kilning, recording the stage timestamp.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractYieldPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly germinationTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kilningTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly maltingProcessId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly steepingHours: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a malting process from steeping to germination or from germination to kilning, recording the stage timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceMaltingStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceMaltingStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a malting process from steeping to germination or from germination to kilning, recording the stage timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [extractYieldPercent]
 * @param {ActionParam.PrimitiveType<"double">} germinationTempCelsius
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} kilningTempCelsius
 * @param {ActionParam.PrimitiveType<"string">} maltingProcessId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} steepingHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceMaltingStage extends ActionDefinition<advanceMaltingStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceMaltingStage';
    description: 'Transitions a malting process from steeping to germination or from germination to kilning, recording the stage timestamp.';
    displayName: 'Advance Malting Stage';
    modifiedEntities: {
      MaltingProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceMaltingStage.ParamsDefinition;
    rid: 'ri.action.advance-malting-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-malting-stage';

    signatures: advanceMaltingStage.Signatures;
  };
  apiName: 'advanceMaltingStage';
  type: 'action';
  unsanitizedApiName: 'advance-malting-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceMaltingStage: advanceMaltingStage = {
  apiName: 'advanceMaltingStage',
  type: 'action',
  unsanitizedApiName: 'advance-malting-stage',
  osdkMetadata: $osdkMetadata,
};
