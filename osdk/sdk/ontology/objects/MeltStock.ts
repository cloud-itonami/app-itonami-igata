import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CastPart } from './CastPart.js';
import type { CartridgeRecord } from './CartridgeRecord.js';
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

export namespace MeltStock {
  export type PropertyKeys =
    | 'alloyComposition'
    | 'batchMassKg'
    | 'cartridgeId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hydrogenContentPpm'
    | 'isQualified'
    | 'meltBatchId'
    | 'meltTemperatureC'
    | 'pourDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fedParts: CastPart.ObjectSet;
    readonly sourceCartridge: $SingleLinkAccessor<CartridgeRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlloyComposition'
     */
    readonly alloyComposition: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchMassKg'
     */
    readonly batchMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CartridgeId'
     */
    readonly cartridgeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HydrogenContentPpm'
     */
    readonly hydrogenContentPpm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsQualified'
     */
    readonly isQualified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeltBatchId'
     */
    readonly meltBatchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MeltTemperatureC'
     */
    readonly meltTemperatureC: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PourDate'
     */
    readonly pourDate: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MeltStock, MeltStock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeltStock.Props = keyof MeltStock.Props,
  > = $Osdk.Instance<MeltStock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeltStock.Props = keyof MeltStock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeltStock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeltStock';
  primaryKeyApiName: 'meltBatchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeltStock.ObjectSet;
    props: MeltStock.Props;
    linksType: MeltStock.Links;
    strictProps: MeltStock.StrictProps;
    requiredProps: 'meltBatchId';
    apiName: 'MeltStock';
    description: 'A batch of molten aluminum-silicon alloy prepared for HPDC casting.';
    displayName: 'Melt Stock (溶湯)';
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
      fedParts: $ObjectMetadata.Link<CastPart, true>;
      sourceCartridge: $ObjectMetadata.Link<CartridgeRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'meltBatchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlloyComposition'
       */
      alloyComposition: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchMassKg'
       */
      batchMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CartridgeId'
       */
      cartridgeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HydrogenContentPpm'
       */
      hydrogenContentPpm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsQualified'
       */
      isQualified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeltBatchId'
       */
      meltBatchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeltTemperatureC'
       */
      meltTemperatureC: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PourDate'
       */
      pourDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.MeltStock';
    status: 'ACTIVE';
    titleProperty: 'meltBatchId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeltStock = {
  type: 'object',
  apiName: 'MeltStock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'meltBatchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeltStock',
  },
} satisfies MeltStock & { internalDoNotUseMetadata: { rid: string } } as MeltStock;
