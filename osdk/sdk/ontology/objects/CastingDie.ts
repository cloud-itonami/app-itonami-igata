import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CastPart } from './CastPart.js';
import type { DieAttestation } from './DieAttestation.js';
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

export namespace CastingDie {
  export type PropertyKeys =
    | 'alloyGrade'
    | 'clampForceTon'
    | 'createdAt'
    | 'dieDesignation'
    | 'dieId'
    | 'dieLengthMm'
    | 'dieWidthMm'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxPartMassKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: DieAttestation.ObjectSet;
    readonly producedParts: CastPart.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlloyGrade'
     */
    readonly alloyGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClampForceTon'
     */
    readonly clampForceTon: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DieDesignation'
     */
    readonly dieDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DieId'
     */
    readonly dieId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DieLengthMm'
     */
    readonly dieLengthMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DieWidthMm'
     */
    readonly dieWidthMm: $PropType['double'] | undefined;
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
     *   display name: 'MaxPartMassKg'
     */
    readonly maxPartMassKg: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CastingDie, CastingDie.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CastingDie.Props = keyof CastingDie.Props,
  > = $Osdk.Instance<CastingDie, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CastingDie.Props = keyof CastingDie.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CastingDie extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CastingDie';
  primaryKeyApiName: 'dieId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CastingDie.ObjectSet;
    props: CastingDie.Props;
    linksType: CastingDie.Links;
    strictProps: CastingDie.StrictProps;
    requiredProps: 'dieId';
    apiName: 'CastingDie';
    description: 'A high-pressure die-casting die/mold used for forming aluminum structural components under clamp force.';
    displayName: 'Casting Die (鋳型)';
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
      attestations: $ObjectMetadata.Link<DieAttestation, true>;
      producedParts: $ObjectMetadata.Link<CastPart, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dieId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlloyGrade'
       */
      alloyGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClampForceTon'
       */
      clampForceTon: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DieDesignation'
       */
      dieDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DieId'
       */
      dieId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DieLengthMm'
       */
      dieLengthMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DieWidthMm'
       */
      dieWidthMm: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'MaxPartMassKg'
       */
      maxPartMassKg: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CastingDie';
    status: 'ACTIVE';
    titleProperty: 'dieId';
    type: 'object';
    visibility: undefined;
  };
}

export const CastingDie = {
  type: 'object',
  apiName: 'CastingDie',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dieId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CastingDie',
  },
} satisfies CastingDie & { internalDoNotUseMetadata: { rid: string } } as CastingDie;
