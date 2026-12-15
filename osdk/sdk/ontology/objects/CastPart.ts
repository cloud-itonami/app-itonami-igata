import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CastingDie } from './CastingDie.js';
import type { MeltStock } from './MeltStock.js';
import type { PartAttestation } from './PartAttestation.js';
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

export namespace CastPart {
  export type PropertyKeys =
    | 'castDate'
    | 'createdAt'
    | 'dieId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAttested'
    | 'meltBatchId'
    | 'ndtResult'
    | 'partDesignation'
    | 'partId'
    | 'partMassKg'
    | 'trimDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: PartAttestation.ObjectSet;
    readonly producingDie: $SingleLinkAccessor<CastingDie>;
    readonly sourceMeltStock: $SingleLinkAccessor<MeltStock>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CastDate'
     */
    readonly castDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DieId'
     */
    readonly dieId: $PropType['string'] | undefined;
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
     *   display name: 'IsAttested'
     */
    readonly isAttested: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeltBatchId'
     */
    readonly meltBatchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NdtResult'
     */
    readonly ndtResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartDesignation'
     */
    readonly partDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartId'
     */
    readonly partId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PartMassKg'
     */
    readonly partMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrimDate'
     */
    readonly trimDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CastPart, CastPart.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CastPart.Props = keyof CastPart.Props,
  > = $Osdk.Instance<CastPart, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CastPart.Props = keyof CastPart.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CastPart extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CastPart';
  primaryKeyApiName: 'partId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CastPart.ObjectSet;
    props: CastPart.Props;
    linksType: CastPart.Links;
    strictProps: CastPart.StrictProps;
    requiredProps: 'partId';
    apiName: 'CastPart';
    description: 'A single cast aluminum structural component produced via HPDC.';
    displayName: 'Cast Part (鋳造品)';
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
      attestations: $ObjectMetadata.Link<PartAttestation, true>;
      producingDie: $ObjectMetadata.Link<CastingDie, false>;
      sourceMeltStock: $ObjectMetadata.Link<MeltStock, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'partId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CastDate'
       */
      castDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DieId'
       */
      dieId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsAttested'
       */
      isAttested: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeltBatchId'
       */
      meltBatchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NdtResult'
       */
      ndtResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartDesignation'
       */
      partDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartId'
       */
      partId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartMassKg'
       */
      partMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrimDate'
       */
      trimDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CastPart';
    status: 'ACTIVE';
    titleProperty: 'partId';
    type: 'object';
    visibility: undefined;
  };
}

export const CastPart = {
  type: 'object',
  apiName: 'CastPart',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'partId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CastPart',
  },
} satisfies CastPart & { internalDoNotUseMetadata: { rid: string } } as CastPart;
