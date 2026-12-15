import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace disposeCartridge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cartridgeId: {
      displayName: 'CartridgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cartridgeType: {
      displayName: 'CartridgeType';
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
    eolDate: {
      displayName: 'EolDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fillDate: {
      displayName: 'FillDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDisposed: {
      displayName: 'IsDisposed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usageCount: {
      displayName: 'UsageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record end-of-life disposal of a cartridge and increment usage tracking.
   */
  export interface Params {
    readonly cartridgeId: ActionParam.PrimitiveType<'string'>;

    readonly cartridgeType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eolDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fillDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDisposed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record end-of-life disposal of a cartridge and increment usage tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: disposeCartridge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<disposeCartridge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record end-of-life disposal of a cartridge and increment usage tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cartridgeId
 * @param {ActionParam.PrimitiveType<"string">} cartridgeType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} eolDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} fillDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDisposed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [usageCount]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface disposeCartridge extends ActionDefinition<disposeCartridge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'disposeCartridge';
    description: 'Record end-of-life disposal of a cartridge and increment usage tracking.';
    displayName: 'Dispose Cartridge';
    modifiedEntities: {
      CartridgeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: disposeCartridge.ParamsDefinition;
    rid: 'ri.action.dispose-cartridge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispose-cartridge';

    signatures: disposeCartridge.Signatures;
  };
  apiName: 'disposeCartridge';
  type: 'action';
  unsanitizedApiName: 'dispose-cartridge';
  osdkMetadata: typeof $osdkMetadata;
}

export const disposeCartridge: disposeCartridge = {
  apiName: 'disposeCartridge',
  type: 'action',
  unsanitizedApiName: 'dispose-cartridge',
  osdkMetadata: $osdkMetadata,
};
