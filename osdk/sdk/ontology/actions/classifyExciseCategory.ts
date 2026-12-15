import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyExciseCategory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classificationId: {
      displayName: 'ClassificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classifiedAt: {
      displayName: 'ClassifiedAt';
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
    exciseCategory: {
      displayName: 'ExciseCategory';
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
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxRatePercent: {
      displayName: 'TaxRatePercent';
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
   * Assigns or updates the national/federal excise-tax classification for a batch. Restricted to human tax authorities.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly classificationId: ActionParam.PrimitiveType<'string'>;

    readonly classifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exciseCategory: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly taxRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates the national/federal excise-tax classification for a batch. Restricted to human tax authorities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyExciseCategory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyExciseCategory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates the national/federal excise-tax classification for a batch. Restricted to human tax authorities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} classificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [classifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} exciseCategory
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"double">} taxRatePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyExciseCategory extends ActionDefinition<classifyExciseCategory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyExciseCategory';
    description: 'Assigns or updates the national/federal excise-tax classification for a batch. Restricted to human tax authorities.';
    displayName: 'Classify Excise Category';
    modifiedEntities: {
      ExciseClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyExciseCategory.ParamsDefinition;
    rid: 'ri.action.classify-excise-category';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-excise-category';

    signatures: classifyExciseCategory.Signatures;
  };
  apiName: 'classifyExciseCategory';
  type: 'action';
  unsanitizedApiName: 'classify-excise-category';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyExciseCategory: classifyExciseCategory = {
  apiName: 'classifyExciseCategory',
  type: 'action',
  unsanitizedApiName: 'classify-excise-category',
  osdkMetadata: $osdkMetadata,
};
