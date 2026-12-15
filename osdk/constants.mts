export const REPO_FULL_NAME = "cloud-itonami/app-itonami-har" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-har-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.harapplifecycle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Har App Lifecycle Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the lifecycle of ClojureScript-based Har application artifacts, their build pipelines, and Kotodama S-form governance within the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/har-app-lifecycle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarAppArtifact": "entityId",
  "BuildPipelineRun": "entityId",
  "KotodamaForm": "entityId",
  "MigrationRecord": "entityId",
  "ProjectManifest": "entityId",
  "ClojureScriptSource": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "trigger-build-pipeline": {
    "objectType": "BuildPipelineRun",
    "primaryKey": "entityId"
  },
  "validate-kotodama-form": {
    "objectType": "KotodamaForm",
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
  "register-source-file": {
    "objectType": "ClojureScriptSource",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
