import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace qualifyMeltStock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alloyGrade: {
      displayName: 'AlloyGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    massKg: {
      displayName: 'MassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pourTemperatureC: {
      displayName: 'PourTemperatureC';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    qualificationStatus: {
      displayName: 'QualificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Transitions a melt stock batch from PENDING to QUALIFIED after alloy composition and temperature verification.
   */
  export interface Params {
    readonly alloyGrade: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly massKg: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pourTemperatureC: ActionParam.PrimitiveType<'double'>;

    readonly qualificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a melt stock batch from PENDING to QUALIFIED after alloy composition and temperature verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: qualifyMeltStock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<qualifyMeltStock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a melt stock batch from PENDING to QUALIFIED after alloy composition and temperature verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alloyGrade
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} massKg
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} pourTemperatureC
 * @param {ActionParam.PrimitiveType<"string">} [qualificationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyMeltStock extends ActionDefinition<qualifyMeltStock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyMeltStock';
    description: 'Transitions a melt stock batch from PENDING to QUALIFIED after alloy composition and temperature verification.';
    displayName: 'Qualify Melt Stock';
    modifiedEntities: {
      MeltStock: {
        created: true;
        modified: false;
      };
    };
    parameters: qualifyMeltStock.ParamsDefinition;
    rid: 'ri.action.qualify-melt-stock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'qualify-melt-stock';

    signatures: qualifyMeltStock.Signatures;
  };
  apiName: 'qualifyMeltStock';
  type: 'action';
  unsanitizedApiName: 'qualify-melt-stock';
  osdkMetadata: typeof $osdkMetadata;
}

export const qualifyMeltStock: qualifyMeltStock = {
  apiName: 'qualifyMeltStock',
  type: 'action',
  unsanitizedApiName: 'qualify-melt-stock',
  osdkMetadata: $osdkMetadata,
};
