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
  description: "Common governed interface for cloud-itonami/app-itonami-har under ADR-2608130100 and ADR-0093.",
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

export const objHarAppArtifact = defineObject({
  apiName: "HarAppArtifact",
  displayName: "Har App Artifact",
  pluralDisplayName: "Har App Artifacts",
  description: "A deployable ClojureScript application artifact produced by the Har build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    appSlug: str(),
    buildVersion: str(),
    compiledAt: ts(),
    isDeployable: bool(),
    bundleSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildPipelineRun = defineObject({
  apiName: "BuildPipelineRun",
  displayName: "Build Pipeline Run",
  pluralDisplayName: "Build Pipeline Runs",
  description: "A single execution of the shadow-cljs build process for a Har application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    triggeredBy: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    exitCode: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaForm = defineObject({
  apiName: "KotodamaForm",
  displayName: "Kotodama S-Form",
  pluralDisplayName: "Kotodama S-Forms",
  description: "A Kotodama S-form specification governing the structure and invariants of a Har application artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formId: str(),
    formName: str(),
    schemaVersion: str(),
    isValidated: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a schema or data migration applied to a Har application artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    migrationScript: str(),
    appliedAt: ts(),
    isReversible: bool(),
    affectedEntities: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectManifest = defineObject({
  apiName: "ProjectManifest",
  displayName: "Project Manifest",
  pluralDisplayName: "Project Manifests",
  description: "The top-level PROJECT.jsonld manifest describing the Har application project structure and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    projectName: str(),
    waveNumber: int(),
    category: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClojureScriptSource = defineObject({
  apiName: "ClojureScriptSource",
  displayName: "ClojureScript Source",
  pluralDisplayName: "ClojureScript Sources",
  description: "A source file or module within the ClojureScript application view.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceId: str(),
    filePath: str(),
    namespace: str(),
    lineCount: int(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesArtifact = defineLink({
  apiName: "producesArtifact",
  one: {
    object: objBuildPipelineRun,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "producingRuns",
      displayName: "producingRuns",
      pluralDisplayName: "producingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByForm = defineLink({
  apiName: "governedByForm",
  one: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "governingForms",
      displayName: "governingForms",
      pluralDisplayName: "governingForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaForm,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsSource = defineLink({
  apiName: "containsSource",
  one: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "sourceFiles",
      displayName: "sourceFiles",
      pluralDisplayName: "sourceFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClojureScriptSource,
    metadata: {
      apiName: "containingArtifact",
      displayName: "containingArtifact",
      pluralDisplayName: "containingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratedBy = defineLink({
  apiName: "migratedBy",
  one: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migratedArtifact",
      displayName: "migratedArtifact",
      pluralDisplayName: "migratedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaredInManifest = defineLink({
  apiName: "declaredInManifest",
  one: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "manifestedArtifacts",
      displayName: "manifestedArtifacts",
      pluralDisplayName: "manifestedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectManifest,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionTriggerBuildPipeline = defineCreateObjectAction({
  objectType: objBuildPipelineRun,
  apiName: "trigger-build-pipeline",
  displayName: "Trigger Build Pipeline",
  description: "Initiates a new shadow-cljs build pipeline run for the specified Har application artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    triggeredBy: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotodamaForm = defineCreateObjectAction({
  objectType: objKotodamaForm,
  apiName: "validate-kotodama-form",
  displayName: "Validate Kotodama S-Form",
  description: "Runs Kotodama S-form validation against a Har app artifact and updates the validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formId: reqStr(),
    formName: reqStr(),
    schemaVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Executes a migration.edn script against the target Har app artifact and records the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    migrationScript: reqStr(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteArtifact = defineCreateObjectAction({
  objectType: objHarAppArtifact,
  apiName: "promote-artifact",
  displayName: "Promote Artifact",
  description: "Marks a Har app artifact as deployable after all Kotodama form validations and migrations have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    appSlug: reqStr(),
    buildVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSourceFile = defineCreateObjectAction({
  objectType: objClojureScriptSource,
  apiName: "register-source-file",
  displayName: "Register Source File",
  description: "Registers a new ClojureScript source file into the ontology with parsed namespace and metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceId: reqStr(),
    filePath: reqStr(),
    namespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
