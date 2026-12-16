import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalEntity = defineObject({
  apiName: "LegalEntity",
  displayName: "Legal Entity",
  pluralDisplayName: "Legal Entitys",
  description: "A registered legal entity tracked in the Itonami registry, keyed by LEI or internal identifier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leiCode: str(),
    legalName: str(),
    jurisdictionCode: str(),
    registrationStatus: str(),
    isicCode: str(),
    lastVerifiedAt: ts(),
    layerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A regulatory filing submitted on behalf of a legal entity, tracking submission lifecycle and validation state.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    entityId: str(),
    filingType: str(),
    submissionStatus: str(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge",
  pluralDisplayName: "Ownership Edges",
  description: "A directed ownership relationship between two legal entities, representing equity or control links.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    sourceEntityId: str(),
    targetEntityId: str(),
    ownershipPercentage: dbl(),
    controlType: str(),
    verifiedAt: ts(),
    isActive: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGleifCoverage = defineObject({
  apiName: "GleifCoverage",
  displayName: "GLEIF Coverage",
  pluralDisplayName: "GLEIF Coverages",
  description: "GLEIF 3.0M dataset coverage snapshot for a legal entity, tracking sync freshness and data completeness.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    entityId: str(),
    gleifStatus: str(),
    lastSyncedAt: ts(),
    dataCompleteness: dbl(),
    syncCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryLayer = defineObject({
  apiName: "RegistryLayer",
  displayName: "Registry Layer",
  pluralDisplayName: "Registry Layers",
  description: "A logical registry layer (e.g. RisingWave projection, AT PDS, LangGraph collector) that governs a subset of legal entity data.",
  primaryKeyPropertyApiName: "layerId",
  titlePropertyApiName: "layerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    layerId: str(),
    layerName: str(),
    layerType: str(),
    isPrimary: bool(),
    recordCount: int(),
    lastSyncedAt: ts(),
    healthStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectorTask = defineObject({
  apiName: "CollectorTask",
  displayName: "Collector Task",
  pluralDisplayName: "Collector Tasks",
  description: "A LangGraph StateGraph task that collects, validates, or dispatches legal entity data from an upstream source.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskName: str(),
    entityId: str(),
    taskStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasFiling = defineLink({
  apiName: "entityHasFiling",
  one: {
    object: objLegalEntity,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasOwnershipEdge = defineLink({
  apiName: "entityHasOwnershipEdge",
  one: {
    object: objLegalEntity,
    metadata: {
      apiName: "ownershipEdges",
      displayName: "ownershipEdges",
      pluralDisplayName: "ownershipEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasGleifCoverage = defineLink({
  apiName: "entityHasGleifCoverage",
  one: {
    object: objLegalEntity,
    metadata: {
      apiName: "gleifCoverages",
      displayName: "gleifCoverages",
      pluralDisplayName: "gleifCoverages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGleifCoverage,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLayerContainsEntity = defineLink({
  apiName: "layerContainsEntity",
  one: {
    object: objRegistryLayer,
    metadata: {
      apiName: "containedEntities",
      displayName: "containedEntities",
      pluralDisplayName: "containedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntity,
    metadata: {
      apiName: "governingLayer",
      displayName: "governingLayer",
      pluralDisplayName: "governingLayer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "layerId",
});

export const linkEntityHasCollectorTask = defineLink({
  apiName: "entityHasCollectorTask",
  one: {
    object: objLegalEntity,
    metadata: {
      apiName: "collectorTasks",
      displayName: "collectorTasks",
      pluralDisplayName: "collectorTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectorTask,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "legalEntityRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "legalEntityRegistryGovernedRecords",
      displayName: "legalEntityRegistryGovernedRecords",
      pluralDisplayName: "legalEntityRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "legalEntityRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "legalEntityRegistryDomainItems",
      displayName: "legalEntityRegistryDomainItems",
      pluralDisplayName: "legalEntityRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterLegalEntity = defineCreateObjectAction({
  objectType: objLegalEntity,
  apiName: "register-legal-entity",
  displayName: "Register Legal Entity",
  description: "Create a new legal entity record in the registry with initial GLEIF lookup and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leiCode: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "submit-filing",
  displayName: "Submit Filing",
  description: "Submit a regulatory filing for a legal entity, transitioning from DRAFT to SUBMITTED state with validation digest binding.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    entityId: reqStr(),
    filingType: reqStr(),
    submissionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncGleifCoverage = defineCreateObjectAction({
  objectType: objGleifCoverage,
  apiName: "sync-gleif-coverage",
  displayName: "Sync GLEIF Coverage",
  description: "Trigger a GLEIF 3.0M dataset sync for a legal entity, updating coverage status and data completeness.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    entityId: reqStr(),
    gleifStatus: reqStr(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOwnershipEdge = defineCreateObjectAction({
  objectType: objOwnershipEdge,
  apiName: "verify-ownership-edge",
  displayName: "Verify Ownership Edge",
  description: "Re-verify an ownership edge against the latest GLEIF and registry data, updating the verifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    sourceEntityId: reqStr(),
    targetEntityId: reqStr(),
    ownershipPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCollectorTask = defineCreateObjectAction({
  objectType: objCollectorTask,
  apiName: "run-collector-task",
  displayName: "Run Collector Task",
  description: "Dispatch a LangGraph StateGraph collector task for a legal entity, initiating data collection or validation.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskName: reqStr(),
    entityId: reqStr(),
    taskStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRegistryLayer = defineCreateObjectAction({
  objectType: objRegistryLayer,
  apiName: "promote-registry-layer",
  displayName: "Promote Registry Layer",
  description: "Promote a registry layer to primary status, reassigning authoritative source designation.",
  status: "active",
  parameterConfiguration: {
    layerId: reqStr(),
    layerName: reqStr(),
    layerType: reqStr(),
    isPrimary: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
