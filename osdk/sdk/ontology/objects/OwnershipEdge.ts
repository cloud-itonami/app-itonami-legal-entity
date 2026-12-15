import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegalEntity } from './LegalEntity.js';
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

export namespace OwnershipEdge {
  export type PropertyKeys =
    | 'controlType'
    | 'createdAt'
    | 'edgeId'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ownershipRatio'
    | 'updatedAt'
    | 'validationDigest'
    | 'verified';

  export interface Links {
    readonly linkedEntities: LegalEntity.ObjectSet;
    readonly parentEntity: $SingleLinkAccessor<LegalEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ControlType'
     */
    readonly controlType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'OwnershipRatio'
     */
    readonly ownershipRatio: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'Verified'
     */
    readonly verified: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OwnershipEdge, OwnershipEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OwnershipEdge.Props = keyof OwnershipEdge.Props,
  > = $Osdk.Instance<OwnershipEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OwnershipEdge.Props = keyof OwnershipEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OwnershipEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OwnershipEdge';
  primaryKeyApiName: 'edgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OwnershipEdge.ObjectSet;
    props: OwnershipEdge.Props;
    linksType: OwnershipEdge.Links;
    strictProps: OwnershipEdge.StrictProps;
    requiredProps: 'edgeId';
    apiName: 'OwnershipEdge';
    description: 'A directed edge representing ownership or control between two legal entities, modeled as a graph relationship.';
    displayName: 'Ownership Edge';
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
      linkedEntities: $ObjectMetadata.Link<LegalEntity, true>;
      parentEntity: $ObjectMetadata.Link<LegalEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'edgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ControlType'
       */
      controlType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OwnershipRatio'
       */
      ownershipRatio: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Verified'
       */
      verified: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.OwnershipEdge';
    status: 'ACTIVE';
    titleProperty: 'edgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const OwnershipEdge = {
  type: 'object',
  apiName: 'OwnershipEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'edgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OwnershipEdge',
  },
} satisfies OwnershipEdge & { internalDoNotUseMetadata: { rid: string } } as OwnershipEdge;
