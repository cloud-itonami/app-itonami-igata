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
    alloyComposition: {
      displayName: 'AlloyComposition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchMassKg: {
      displayName: 'BatchMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    cartridgeId: {
      displayName: 'CartridgeId';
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
    hydrogenContentPpm: {
      displayName: 'HydrogenContentPpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isQualified: {
      displayName: 'IsQualified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meltBatchId: {
      displayName: 'MeltBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meltTemperatureC: {
      displayName: 'MeltTemperatureC';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pourDate: {
      displayName: 'PourDate';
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
   * Mark a melt batch as quality-qualified based on hydrogen content and temperature checks.
   */
  export interface Params {
    readonly alloyComposition: ActionParam.PrimitiveType<'string'>;

    readonly batchMassKg: ActionParam.PrimitiveType<'double'>;

    readonly cartridgeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydrogenContentPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly isQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meltBatchId: ActionParam.PrimitiveType<'string'>;

    readonly meltTemperatureC: ActionParam.PrimitiveType<'double'>;

    readonly pourDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a melt batch as quality-qualified based on hydrogen content and temperature checks.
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
 * Mark a melt batch as quality-qualified based on hydrogen content and temperature checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alloyComposition
 * @param {ActionParam.PrimitiveType<"double">} batchMassKg
 * @param {ActionParam.PrimitiveType<"string">} [cartridgeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hydrogenContentPpm]
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualified]
 * @param {ActionParam.PrimitiveType<"string">} meltBatchId
 * @param {ActionParam.PrimitiveType<"double">} meltTemperatureC
 * @param {ActionParam.PrimitiveType<"timestamp">} [pourDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface qualifyMeltStock extends ActionDefinition<qualifyMeltStock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'qualifyMeltStock';
    description: 'Mark a melt batch as quality-qualified based on hydrogen content and temperature checks.';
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
