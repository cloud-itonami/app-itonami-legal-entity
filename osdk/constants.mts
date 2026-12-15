export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-entity" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalentityregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalEntity" as const;
export const ONTOLOGY_DISPLAY_NAME = "Legal Entity Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for legal entity registration, GLEIF LEI coverage, ownership edges, and filing lifecycle across the Itonami legal-entity registry layers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "Gleifcoverage": "coverageId",
  "CollectorTask": "taskId",
  "RegistryLayer": "layerId"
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
  "verify-ownership-edge": {
    "objectType": "OwnershipEdge",
    "primaryKey": "edgeId"
  },
  "sync-gleif-coverage": {
    "objectType": "Gleifcoverage",
    "primaryKey": "coverageId"
  },
  "run-collector-task": {
    "objectType": "CollectorTask",
    "primaryKey": "taskId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
