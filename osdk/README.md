<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-legal-entity — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-v1`
- **Display Name**: Legal Entity Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `legalEntityRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `legalEntityRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegalEntity` (PK: `entityId`) — A registered legal entity tracked in the Itonami registry, keyed by LEI or internal identifier.
- `FilingRecord` (PK: `filingId`) — A regulatory filing submitted on behalf of a legal entity, tracking submission lifecycle and validation state.
- `OwnershipEdge` (PK: `edgeId`) — A directed ownership relationship between two legal entities, representing equity or control links.
- `GleifCoverage` (PK: `coverageId`) — GLEIF 3.0M dataset coverage snapshot for a legal entity, tracking sync freshness and data completeness.
- `RegistryLayer` (PK: `layerId`) — A logical registry layer (e.g. RisingWave projection, AT PDS, LangGraph collector) that governs a subset of legal entity data.
- `CollectorTask` (PK: `taskId`) — A LangGraph StateGraph task that collects, validates, or dispatches legal entity data from an upstream source.
