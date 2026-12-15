import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-legal-entity under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalEntity = defineObject({
  apiName: "LegalEntity",
  displayName: "Legal Entity",
  pluralDisplayName: "Legal Entitys",
  description: "A registered legal entity identified by its GLEIF LEI, representing the canonical record in the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leiCode: str(),
    legalName: str(),
    jurisdictionCode: str(),
    entityStatus: str(),
    registrationDate: ts(),
    gleifCoverage: bool(),
    edgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A regulatory filing submitted to or concerning a legal entity, tracked through the registry lifecycle.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    submissionDate: ts(),
    processingStatus: str(),
    documentUrl: str(),
    reviewerNotes: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge",
  pluralDisplayName: "Ownership Edges",
  description: "A directed edge representing ownership or control between two legal entities, modeled as a graph relationship.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    ownershipRatio: dbl(),
    controlType: str(),
    effectiveDate: ts(),
    verified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGleifcoverage = defineObject({
  apiName: "Gleifcoverage",
  displayName: "GLEIF Coverage",
  pluralDisplayName: "GLEIF Coverages",
  description: "Coverage status of a legal entity within the GLEIF 3.0M dataset, used by the dispatcher-side RisingWave projection.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    datasetVersion: str(),
    lastSyncedAt: ts(),
    recordCount: int(),
    projectionStatus: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectorTask = defineObject({
  apiName: "CollectorTask",
  displayName: "Collector Task",
  pluralDisplayName: "Collector Tasks",
  description: "A StateGraph collector task in the lg-clj LangGraph port, responsible for ingesting and normalizing entity data.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskName: str(),
    executionState: str(),
    lastRunAt: ts(),
    retryCount: int(),
    assertionCount: int(),
    layerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryLayer = defineObject({
  apiName: "RegistryLayer",
  displayName: "Registry Layer",
  pluralDisplayName: "Registry Layers",
  description: "A distinct implementation layer within the legal-entity repository (appview, kotoba, lg-clj, or dispatcher), each with its own runtime and build root.",
  primaryKeyPropertyApiName: "layerId",
  titlePropertyApiName: "layerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    layerId: str(),
    layerName: str(),
    language: str(),
    isOperational: bool(),
    testCount: int(),
    lastMigrationAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkEntityCoveredByGleif = defineLink({
  apiName: "entityCoveredByGleif",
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
    object: objGleifcoverage,
    metadata: {
      apiName: "coveredEntity",
      displayName: "coveredEntity",
      pluralDisplayName: "coveredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLayerContainsCollector = defineLink({
  apiName: "layerContainsCollector",
  one: {
    object: objRegistryLayer,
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
      apiName: "parentLayer",
      displayName: "parentLayer",
      pluralDisplayName: "parentLayer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "layerId",
});

export const linkOwnershipEdgeLinksEntity = defineLink({
  apiName: "ownershipEdgeLinksEntity",
  one: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "linkedEntities",
      displayName: "linkedEntities",
      pluralDisplayName: "linkedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntity,
    metadata: {
      apiName: "sourceEdge",
      displayName: "sourceEdge",
      pluralDisplayName: "sourceEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const actionRegisterLegalEntity = defineCreateObjectAction({
  objectType: objLegalEntity,
  apiName: "register-legal-entity",
  displayName: "Register Legal Entity",
  description: "Create a new legal entity record with LEI validation and ISIC classification.",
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
  description: "Submit a regulatory filing against an existing legal entity and set processing status to PENDING.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    submissionDate: reqTs(),
    processingStatus: reqStr(),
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
  description: "Mark an ownership edge as verified against GLEIF source data.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    ownershipRatio: reqDbl(),
    controlType: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncGleifCoverage = defineCreateObjectAction({
  objectType: objGleifcoverage,
  apiName: "sync-gleif-coverage",
  displayName: "Sync GLEIF Coverage",
  description: "Trigger synchronization of GLEIF 3.0M dataset and update projection status.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    datasetVersion: reqStr(),
    lastSyncedAt: reqTs(),
    recordCount: reqInt(),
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
  description: "Execute a StateGraph collector task and transition its execution state to RUNNING.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskName: reqStr(),
    executionState: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
