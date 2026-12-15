import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectorTask } from './CollectorTask.js';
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

export namespace RegistryLayer {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'language'
    | 'lastMigrationAt'
    | 'layerId'
    | 'layerName'
    | 'testCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectorTasks: CollectorTask.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Language'
     */
    readonly language: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMigrationAt'
     */
    readonly lastMigrationAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LayerId'
     */
    readonly layerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LayerName'
     */
    readonly layerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestCount'
     */
    readonly testCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegistryLayer, RegistryLayer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistryLayer.Props = keyof RegistryLayer.Props,
  > = $Osdk.Instance<RegistryLayer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistryLayer.Props = keyof RegistryLayer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegistryLayer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegistryLayer';
  primaryKeyApiName: 'layerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegistryLayer.ObjectSet;
    props: RegistryLayer.Props;
    linksType: RegistryLayer.Links;
    strictProps: RegistryLayer.StrictProps;
    requiredProps: 'layerId';
    apiName: 'RegistryLayer';
    description: 'A distinct implementation layer within the legal-entity repository (appview, kotoba, lg-clj, or dispatcher), each with its own runtime and build root.';
    displayName: 'Registry Layer';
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
      collectorTasks: $ObjectMetadata.Link<CollectorTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'layerId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Language'
       */
      language: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMigrationAt'
       */
      lastMigrationAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LayerId'
       */
      layerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LayerName'
       */
      layerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestCount'
       */
      testCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RegistryLayer';
    status: 'ACTIVE';
    titleProperty: 'layerId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegistryLayer = {
  type: 'object',
  apiName: 'RegistryLayer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'layerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegistryLayer',
  },
} satisfies RegistryLayer & { internalDoNotUseMetadata: { rid: string } } as RegistryLayer;
