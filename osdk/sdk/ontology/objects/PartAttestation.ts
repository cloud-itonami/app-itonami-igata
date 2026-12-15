import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CastPart } from './CastPart.js';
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

export namespace PartAttestation {
  export type PropertyKeys =
    | 'alloyAttestationRef'
    | 'attestationDate'
    | 'conformanceGrade'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectorId'
    | 'isReleased'
    | 'partAttestationId'
    | 'partId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestedPart: $SingleLinkAccessor<CastPart>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlloyAttestationRef'
     */
    readonly alloyAttestationRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttestationDate'
     */
    readonly attestationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConformanceGrade'
     */
    readonly conformanceGrade: $PropType['string'] | undefined;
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
     *   display name: 'InspectorId'
     */
    readonly inspectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReleased'
     */
    readonly isReleased: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartAttestationId'
     */
    readonly partAttestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PartId'
     */
    readonly partId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PartAttestation, PartAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartAttestation.Props = keyof PartAttestation.Props,
  > = $Osdk.Instance<PartAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartAttestation.Props = keyof PartAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PartAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PartAttestation';
  primaryKeyApiName: 'partAttestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PartAttestation.ObjectSet;
    props: PartAttestation.Props;
    linksType: PartAttestation.Links;
    strictProps: PartAttestation.StrictProps;
    requiredProps: 'partAttestationId';
    apiName: 'PartAttestation';
    description: 'A formal attestation record certifying the quality and conformity of a cast part.';
    displayName: 'Part Attestation (部品証書)';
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
      attestedPart: $ObjectMetadata.Link<CastPart, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'partAttestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlloyAttestationRef'
       */
      alloyAttestationRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestationDate'
       */
      attestationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConformanceGrade'
       */
      conformanceGrade: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InspectorId'
       */
      inspectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReleased'
       */
      isReleased: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartAttestationId'
       */
      partAttestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartId'
       */
      partId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PartAttestation';
    status: 'ACTIVE';
    titleProperty: 'partAttestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PartAttestation = {
  type: 'object',
  apiName: 'PartAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'partAttestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PartAttestation',
  },
} satisfies PartAttestation & { internalDoNotUseMetadata: { rid: string } } as PartAttestation;
