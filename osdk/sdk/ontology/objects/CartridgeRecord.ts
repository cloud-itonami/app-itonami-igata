import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeltStock } from './MeltStock.js';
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

export namespace CartridgeRecord {
  export type PropertyKeys =
    | 'cartridgeId'
    | 'cartridgeType'
    | 'createdAt'
    | 'egressPermitted'
    | 'eolDate'
    | 'executionMode'
    | 'fillDate'
    | 'governanceStatus'
    | 'isDisposed'
    | 'updatedAt'
    | 'usageCount'
    | 'validationDigest';

  export interface Links {
    readonly usedInMeltBatches: MeltStock.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CartridgeId'
     */
    readonly cartridgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CartridgeType'
     */
    readonly cartridgeType: $PropType['string'] | undefined;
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
     *   display name: 'EolDate'
     */
    readonly eolDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FillDate'
     */
    readonly fillDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDisposed'
     */
    readonly isDisposed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UsageCount'
     */
    readonly usageCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CartridgeRecord, CartridgeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CartridgeRecord.Props = keyof CartridgeRecord.Props,
  > = $Osdk.Instance<CartridgeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CartridgeRecord.Props = keyof CartridgeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CartridgeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CartridgeRecord';
  primaryKeyApiName: 'cartridgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CartridgeRecord.ObjectSet;
    props: CartridgeRecord.Props;
    linksType: CartridgeRecord.Links;
    strictProps: CartridgeRecord.StrictProps;
    requiredProps: 'cartridgeId';
    apiName: 'CartridgeRecord';
    description: 'A record tracking the lifecycle of a magnesium or alloy cartridge used in the HPDC process.';
    displayName: 'Cartridge Record (カートリッジ記録)';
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
      usedInMeltBatches: $ObjectMetadata.Link<MeltStock, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cartridgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CartridgeId'
       */
      cartridgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CartridgeType'
       */
      cartridgeType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EolDate'
       */
      eolDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FillDate'
       */
      fillDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDisposed'
       */
      isDisposed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UsageCount'
       */
      usageCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CartridgeRecord';
    status: 'ACTIVE';
    titleProperty: 'cartridgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CartridgeRecord = {
  type: 'object',
  apiName: 'CartridgeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cartridgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CartridgeRecord',
  },
} satisfies CartridgeRecord & { internalDoNotUseMetadata: { rid: string } } as CartridgeRecord;
