import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncGleifCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageId: {
      displayName: 'CoverageId';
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
    datasetVersion: {
      displayName: 'DatasetVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    projectionStatus: {
      displayName: 'ProjectionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Trigger synchronization of GLEIF 3.0M dataset and update projection status.
   */
  export interface Params {
    readonly coverageId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetVersion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly projectionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger synchronization of GLEIF 3.0M dataset and update projection status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncGleifCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncGleifCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger synchronization of GLEIF 3.0M dataset and update projection status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coverageId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} [projectionStatus]
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncGleifCoverage extends ActionDefinition<syncGleifCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncGleifCoverage';
    description: 'Trigger synchronization of GLEIF 3.0M dataset and update projection status.';
    displayName: 'Sync GLEIF Coverage';
    modifiedEntities: {
      Gleifcoverage: {
        created: true;
        modified: false;
      };
    };
    parameters: syncGleifCoverage.ParamsDefinition;
    rid: 'ri.action.sync-gleif-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-gleif-coverage';

    signatures: syncGleifCoverage.Signatures;
  };
  apiName: 'syncGleifCoverage';
  type: 'action';
  unsanitizedApiName: 'sync-gleif-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncGleifCoverage: syncGleifCoverage = {
  apiName: 'syncGleifCoverage',
  type: 'action',
  unsanitizedApiName: 'sync-gleif-coverage',
  osdkMetadata: $osdkMetadata,
};
