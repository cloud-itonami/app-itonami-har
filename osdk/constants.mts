export const REPO_FULL_NAME = "cloud-itonami/app-itonami-har" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-har-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.harappotonami" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Har App Otonami Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami Har application build, migration, and Kotodama S-form artifact lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "harAppOtonamiToRepositoryAnchor",
    "fromObject": "HarAppArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "harAppOtonamiToCanonicalParent",
    "fromObject": "HarAppArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/har-app-otonami-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarAppArtifact": "entityId",
  "ClojureScriptSource": "entityId",
  "BuildPipelineRun": "entityId",
  "MigrationRecord": "entityId",
  "ProjectManifest": "entityId",
  "KotodamaForm": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-file": {
    "objectType": "ClojureScriptSource",
    "primaryKey": "entityId"
  },
  "trigger-build-pipeline": {
    "objectType": "BuildPipelineRun",
    "primaryKey": "entityId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "promote-artifact": {
    "objectType": "HarAppArtifact",
    "primaryKey": "entityId"
  },
  "validate-kotodama-form": {
    "objectType": "KotodamaForm",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
