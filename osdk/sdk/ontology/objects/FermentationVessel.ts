import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FermentationVessel {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'diacetylPpm'
    | 'egressPermitted'
    | 'executionMode'
    | 'fermentationTempCelsius'
    | 'governanceStatus'
    | 'lastReadingAt'
    | 'microbialLoadCfml'
    | 'pressureBar'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselId'
    | 'yeastStrain';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiacetylPpm'
     */
    readonly diacetylPpm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FermentationTempCelsius'
     */
    readonly fermentationTempCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReadingAt'
     */
    readonly lastReadingAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MicrobialLoadCfml'
     */
    readonly microbialLoadCfml: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureBar'
     */
    readonly pressureBar: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VesselId'
     */
    readonly vesselId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'YeastStrain'
     */
    readonly yeastStrain: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FermentationVessel, FermentationVessel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FermentationVessel.Props = keyof FermentationVessel.Props,
  > = $Osdk.Instance<FermentationVessel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FermentationVessel.Props = keyof FermentationVessel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FermentationVessel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FermentationVessel';
  primaryKeyApiName: 'vesselId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FermentationVessel.ObjectSet;
    props: FermentationVessel.Props;
    linksType: FermentationVessel.Links;
    strictProps: FermentationVessel.StrictProps;
    requiredProps: 'vesselId';
    apiName: 'FermentationVessel';
    description: 'A fermentation tank record tracking yeast activity, temperature, pressure, and diacetyl levels during fermentation.';
    displayName: 'Fermentation Vessel';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vesselId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiacetylPpm'
       */
      diacetylPpm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FermentationTempCelsius'
       */
      fermentationTempCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReadingAt'
       */
      lastReadingAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MicrobialLoadCfml'
       */
      microbialLoadCfml: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureBar'
       */
      pressureBar: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselId'
       */
      vesselId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YeastStrain'
       */
      yeastStrain: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FermentationVessel';
    status: 'ACTIVE';
    titleProperty: 'vesselId';
    type: 'object';
    visibility: undefined;
  };
}

export const FermentationVessel = {
  type: 'object',
  apiName: 'FermentationVessel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vesselId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FermentationVessel',
  },
} satisfies FermentationVessel & { internalDoNotUseMetadata: { rid: string } } as FermentationVessel;
