import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyOwnershipEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    controlType: {
      displayName: 'ControlType';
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
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
      nullable: true;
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
    ownershipRatio: {
      displayName: 'OwnershipRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Mark an ownership edge as verified against GLEIF source data.
   */
  export interface Params {
    readonly controlType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeId: ActionParam.PrimitiveType<'string'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ownershipRatio: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an ownership edge as verified against GLEIF source data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyOwnershipEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyOwnershipEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an ownership edge as verified against GLEIF source data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} controlType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeId
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} ownershipRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface verifyOwnershipEdge extends ActionDefinition<verifyOwnershipEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyOwnershipEdge';
    description: 'Mark an ownership edge as verified against GLEIF source data.';
    displayName: 'Verify Ownership Edge';
    modifiedEntities: {
      OwnershipEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyOwnershipEdge.ParamsDefinition;
    rid: 'ri.action.verify-ownership-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-ownership-edge';

    signatures: verifyOwnershipEdge.Signatures;
  };
  apiName: 'verifyOwnershipEdge';
  type: 'action';
  unsanitizedApiName: 'verify-ownership-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyOwnershipEdge: verifyOwnershipEdge = {
  apiName: 'verifyOwnershipEdge',
  type: 'action',
  unsanitizedApiName: 'verify-ownership-edge',
  osdkMetadata: $osdkMetadata,
};
