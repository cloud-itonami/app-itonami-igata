import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDieAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationDate: {
      displayName: 'AttestationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationResult: {
      displayName: 'AttestationResult';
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
    dieId: {
      displayName: 'DieId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    nextReviewDate: {
      displayName: 'NextReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    notes: {
      displayName: 'Notes';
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
   * Issue a formal attestation certifying the condition and qualification of a casting die.
   */
  export interface Params {
    readonly attestationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestationResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dieId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly nextReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a formal attestation certifying the condition and qualification of a casting die.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDieAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDieAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a formal attestation certifying the condition and qualification of a casting die.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationDate
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} attestationResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dieId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextReviewDate]
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDieAttestation extends ActionDefinition<issueDieAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDieAttestation';
    description: 'Issue a formal attestation certifying the condition and qualification of a casting die.';
    displayName: 'Issue Die Attestation';
    modifiedEntities: {
      DieAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDieAttestation.ParamsDefinition;
    rid: 'ri.action.issue-die-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-die-attestation';

    signatures: issueDieAttestation.Signatures;
  };
  apiName: 'issueDieAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-die-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDieAttestation: issueDieAttestation = {
  apiName: 'issueDieAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-die-attestation',
  osdkMetadata: $osdkMetadata,
};
