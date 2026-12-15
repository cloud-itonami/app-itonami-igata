import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseCastPart {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    castDate: {
      displayName: 'CastDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAttested: {
      displayName: 'IsAttested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meltBatchId: {
      displayName: 'MeltBatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ndtResult: {
      displayName: 'NdtResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partDesignation: {
      displayName: 'PartDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partId: {
      displayName: 'PartId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partMassKg: {
      displayName: 'PartMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    trimDate: {
      displayName: 'TrimDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mark a cast part as released for downstream use after passing NDT and trim QC.
   */
  export interface Params {
    readonly castDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dieId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAttested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meltBatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ndtResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly partDesignation: ActionParam.PrimitiveType<'string'>;

    readonly partId: ActionParam.PrimitiveType<'string'>;

    readonly partMassKg: ActionParam.PrimitiveType<'double'>;

    readonly trimDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a cast part as released for downstream use after passing NDT and trim QC.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseCastPart.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseCastPart.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a cast part as released for downstream use after passing NDT and trim QC.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} castDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dieId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAttested]
 * @param {ActionParam.PrimitiveType<"string">} [meltBatchId]
 * @param {ActionParam.PrimitiveType<"string">} [ndtResult]
 * @param {ActionParam.PrimitiveType<"string">} partDesignation
 * @param {ActionParam.PrimitiveType<"string">} partId
 * @param {ActionParam.PrimitiveType<"double">} partMassKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [trimDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseCastPart extends ActionDefinition<releaseCastPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseCastPart';
    description: 'Mark a cast part as released for downstream use after passing NDT and trim QC.';
    displayName: 'Release Cast Part';
    modifiedEntities: {
      CastPart: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseCastPart.ParamsDefinition;
    rid: 'ri.action.release-cast-part';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-cast-part';

    signatures: releaseCastPart.Signatures;
  };
  apiName: 'releaseCastPart';
  type: 'action';
  unsanitizedApiName: 'release-cast-part';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseCastPart: releaseCastPart = {
  apiName: 'releaseCastPart',
  type: 'action',
  unsanitizedApiName: 'release-cast-part',
  osdkMetadata: $osdkMetadata,
};
