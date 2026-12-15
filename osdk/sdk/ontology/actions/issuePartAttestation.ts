import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issuePartAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alloyAttestationRef: {
      displayName: 'AlloyAttestationRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    attestationDate: {
      displayName: 'AttestationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    conformanceGrade: {
      displayName: 'ConformanceGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReleased: {
      displayName: 'IsReleased';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    partAttestationId: {
      displayName: 'PartAttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partId: {
      displayName: 'PartId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Issue a formal attestation certifying the quality and conformity of a cast part.
   */
  export interface Params {
    readonly alloyAttestationRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly attestationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly conformanceGrade: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly isReleased?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly partAttestationId: ActionParam.PrimitiveType<'string'>;

    readonly partId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a formal attestation certifying the quality and conformity of a cast part.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issuePartAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issuePartAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a formal attestation certifying the quality and conformity of a cast part.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [alloyAttestationRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationDate
 * @param {ActionParam.PrimitiveType<"string">} conformanceGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"boolean">} [isReleased]
 * @param {ActionParam.PrimitiveType<"string">} partAttestationId
 * @param {ActionParam.PrimitiveType<"string">} [partId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issuePartAttestation extends ActionDefinition<issuePartAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePartAttestation';
    description: 'Issue a formal attestation certifying the quality and conformity of a cast part.';
    displayName: 'Issue Part Attestation';
    modifiedEntities: {
      PartAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issuePartAttestation.ParamsDefinition;
    rid: 'ri.action.issue-part-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-part-attestation';

    signatures: issuePartAttestation.Signatures;
  };
  apiName: 'issuePartAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-part-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issuePartAttestation: issuePartAttestation = {
  apiName: 'issuePartAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-part-attestation',
  osdkMetadata: $osdkMetadata,
};
