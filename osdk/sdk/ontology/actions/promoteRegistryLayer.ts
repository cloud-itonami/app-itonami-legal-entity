import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteRegistryLayer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    healthStatus: {
      displayName: 'HealthStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    layerId: {
      displayName: 'LayerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    layerName: {
      displayName: 'LayerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    layerType: {
      displayName: 'LayerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Promote a registry layer to primary status, reassigning authoritative source designation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPrimary: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly layerId: ActionParam.PrimitiveType<'string'>;

    readonly layerName: ActionParam.PrimitiveType<'string'>;

    readonly layerType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a registry layer to primary status, reassigning authoritative source designation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteRegistryLayer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteRegistryLayer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a registry layer to primary status, reassigning authoritative source designation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [healthStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} isPrimary
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} layerId
 * @param {ActionParam.PrimitiveType<"string">} layerName
 * @param {ActionParam.PrimitiveType<"string">} layerType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [recordCount]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteRegistryLayer extends ActionDefinition<promoteRegistryLayer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteRegistryLayer';
    description: 'Promote a registry layer to primary status, reassigning authoritative source designation.';
    displayName: 'Promote Registry Layer';
    modifiedEntities: {
      RegistryLayer: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteRegistryLayer.ParamsDefinition;
    rid: 'ri.action.promote-registry-layer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-registry-layer';

    signatures: promoteRegistryLayer.Signatures;
  };
  apiName: 'promoteRegistryLayer';
  type: 'action';
  unsanitizedApiName: 'promote-registry-layer';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteRegistryLayer: promoteRegistryLayer = {
  apiName: 'promoteRegistryLayer',
  type: 'action',
  unsanitizedApiName: 'promote-registry-layer',
  osdkMetadata: $osdkMetadata,
};
