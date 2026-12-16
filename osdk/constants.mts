export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-entity" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalentityregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalEntity" as const;
export const ONTOLOGY_DISPLAY_NAME = "Legal Entity Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for legal entity registration, filing, ownership edges, and GLEIF coverage tracking across the Itonami registry layers." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "legalEntityRegistryToRepositoryAnchor",
    "fromObject": "LegalEntity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "legalEntityRegistryToCanonicalParent",
    "fromObject": "LegalEntity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-entity-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalEntity": "entityId",
  "FilingRecord": "filingId",
  "OwnershipEdge": "edgeId",
  "GleifCoverage": "coverageId",
  "RegistryLayer": "layerId",
  "CollectorTask": "taskId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-entity": {
    "objectType": "LegalEntity",
    "primaryKey": "entityId"
  },
  "submit-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "sync-gleif-coverage": {
    "objectType": "GleifCoverage",
    "primaryKey": "coverageId"
  },
  "verify-ownership-edge": {
    "objectType": "OwnershipEdge",
    "primaryKey": "edgeId"
  },
  "run-collector-task": {
    "objectType": "CollectorTask",
    "primaryKey": "taskId"
  },
  "promote-registry-layer": {
    "objectType": "RegistryLayer",
    "primaryKey": "layerId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
