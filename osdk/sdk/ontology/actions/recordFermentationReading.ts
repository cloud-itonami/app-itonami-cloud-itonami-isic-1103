import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFermentationReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: true;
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
    fermentationTempCelsius: {
      displayName: 'FermentationTempCelsius';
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
    lastReadingAt: {
      displayName: 'LastReadingAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    microbialLoadCfml: {
      displayName: 'MicrobialLoadCfml';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pressureBar: {
      displayName: 'PressureBar';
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
    vesselId: {
      displayName: 'VesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yeastStrain: {
      displayName: 'YeastStrain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a sensor reading (temperature, pressure, diacetyl, microbial load) to the fermentation vessel record.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diacetylPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fermentationTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReadingAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly microbialLoadCfml?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pressureBar: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselId: ActionParam.PrimitiveType<'string'>;

    readonly yeastStrain: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a sensor reading (temperature, pressure, diacetyl, microbial load) to the fermentation vessel record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFermentationReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFermentationReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a sensor reading (temperature, pressure, diacetyl, microbial load) to the fermentation vessel record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [diacetylPpm]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fermentationTempCelsius
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReadingAt]
 * @param {ActionParam.PrimitiveType<"integer">} [microbialLoadCfml]
 * @param {ActionParam.PrimitiveType<"double">} pressureBar
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselId
 * @param {ActionParam.PrimitiveType<"string">} yeastStrain
 */
export interface recordFermentationReading extends ActionDefinition<recordFermentationReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFermentationReading';
    description: 'Appends a sensor reading (temperature, pressure, diacetyl, microbial load) to the fermentation vessel record.';
    displayName: 'Record Fermentation Reading';
    modifiedEntities: {
      FermentationVessel: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFermentationReading.ParamsDefinition;
    rid: 'ri.action.record-fermentation-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-fermentation-reading';

    signatures: recordFermentationReading.Signatures;
  };
  apiName: 'recordFermentationReading';
  type: 'action';
  unsanitizedApiName: 'record-fermentation-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFermentationReading: recordFermentationReading = {
  apiName: 'recordFermentationReading',
  type: 'action',
  unsanitizedApiName: 'record-fermentation-reading',
  osdkMetadata: $osdkMetadata,
};
