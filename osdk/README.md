<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-har — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-har-v1`
- **Display Name**: Har App Otonami Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `harAppOtonamiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `harAppOtonamiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HarAppArtifact` (PK: `entityId`) — A deployable ClojureScript application artifact produced by the Har build pipeline.
- `ClojureScriptSource` (PK: `entityId`) — A source file tracked in the Har app repository used for ClojureScript compilation.
- `BuildPipelineRun` (PK: `entityId`) — A single execution of the CI/CD build pipeline for the Har application.
- `MigrationRecord` (PK: `entityId`) — A record of a schema or data migration applied to the Har ontology.
- `ProjectManifest` (PK: `entityId`) — Top-level project metadata manifest (PROJECT.jsonld) governing the Har application.
- `KotodamaForm` (PK: `entityId`) — A Kotodama S-form specification governing ontology admission and validation rules.
