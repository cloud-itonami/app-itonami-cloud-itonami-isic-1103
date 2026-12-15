import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitQualityInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abvPercent: {
      displayName: 'AbvPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diacetylPpm: {
      displayName: 'DiacetylPpm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    fillQuantityLiters: {
      displayName: 'FillQuantityLiters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ibuValue: {
      displayName: 'IbuValue';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    microbialLoadCfml: {
      displayName: 'MicrobialLoadCfml';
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
   * Creates a quality inspection record with ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity measurements.
   */
  export interface Params {
    readonly abvPercent: ActionParam.PrimitiveType<'double'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diacetylPpm: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractYieldPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly fillQuantityLiters?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ibuValue: ActionParam.PrimitiveType<'integer'>;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly microbialLoadCfml?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a quality inspection record with ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity measurements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitQualityInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitQualityInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a quality inspection record with ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity measurements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} abvPercent
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} diacetylPpm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [extractYieldPercent]
 * @param {ActionParam.PrimitiveType<"double">} [fillQuantityLiters]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} ibuValue
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"integer">} [microbialLoadCfml]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitQualityInspection extends ActionDefinition<submitQualityInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitQualityInspection';
    description: 'Creates a quality inspection record with ABV, IBU, diacetyl, microbial load, extract yield, and fill quantity measurements.';
    displayName: 'Submit Quality Inspection';
    modifiedEntities: {
      QualityInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: submitQualityInspection.ParamsDefinition;
    rid: 'ri.action.submit-quality-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-quality-inspection';

    signatures: submitQualityInspection.Signatures;
  };
  apiName: 'submitQualityInspection';
  type: 'action';
  unsanitizedApiName: 'submit-quality-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitQualityInspection: submitQualityInspection = {
  apiName: 'submitQualityInspection',
  type: 'action',
  unsanitizedApiName: 'submit-quality-inspection',
  osdkMetadata: $osdkMetadata,
};
