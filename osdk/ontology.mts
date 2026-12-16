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
    artifactVersion: str(),
    buildStatus: str(),
    isDeployable: bool(),
    lastBuildTimestamp: ts(),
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

export const objClojureScriptSource = defineObject({
  apiName: "ClojureScriptSource",
  displayName: "ClojureScript Source",
  pluralDisplayName: "ClojureScript Sources",
  description: "A source file tracked in the Har app repository used for ClojureScript compilation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    lineCount: int(),
    lastModified: ts(),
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

export const objBuildPipelineRun = defineObject({
  apiName: "BuildPipelineRun",
  displayName: "Build Pipeline Run",
  pluralDisplayName: "Build Pipeline Runs",
  description: "A single execution of the CI/CD build pipeline for the Har application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runNumber: int(),
    durationSeconds: dbl(),
    isSuccessful: bool(),
    startedAt: ts(),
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

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a schema or data migration applied to the Har ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationVersion: str(),
    isApplied: bool(),
    appliedAt: ts(),
    affectedObjectCount: int(),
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

export const objProjectManifest = defineObject({
  apiName: "ProjectManifest",
  displayName: "Project Manifest",
  pluralDisplayName: "Project Manifests",
  description: "Top-level project metadata manifest (PROJECT.jsonld) governing the Har application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    waveNumber: int(),
    isActive: bool(),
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

export const objKotodamaForm = defineObject({
  apiName: "KotodamaForm",
  displayName: "Kotodama S-Form",
  pluralDisplayName: "Kotodama S-Forms",
  description: "A Kotodama S-form specification governing ontology admission and validation rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formDigest: str(),
    isValidated: bool(),
    validationTimestamp: ts(),
    ruleCount: int(),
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

export const linkSourceFileContributesToArtifact = defineLink({
  apiName: "sourceFileContributesToArtifact",
  one: {
    object: objClojureScriptSource,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "sourceFiles",
      displayName: "sourceFiles",
      pluralDisplayName: "sourceFiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRunProducesArtifact = defineLink({
  apiName: "pipelineRunProducesArtifact",
  one: {
    object: objBuildPipelineRun,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "pipelineRuns",
      displayName: "pipelineRuns",
      pluralDisplayName: "pipelineRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsManifest = defineLink({
  apiName: "migrationAffectsManifest",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectManifest,
    metadata: {
      apiName: "migrations",
      displayName: "migrations",
      pluralDisplayName: "migrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaFormGovernsArtifact = defineLink({
  apiName: "kotodamaFormGovernsArtifact",
  one: {
    object: objKotodamaForm,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "governingForms",
      displayName: "governingForms",
      pluralDisplayName: "governingForms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestContainsSourceFile = defineLink({
  apiName: "manifestContainsSourceFile",
  one: {
    object: objProjectManifest,
    metadata: {
      apiName: "sourceFile",
      displayName: "sourceFile",
      pluralDisplayName: "sourceFile",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClojureScriptSource,
    metadata: {
      apiName: "manifestedFiles",
      displayName: "manifestedFiles",
      pluralDisplayName: "manifestedFiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "harAppOtonamiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "harAppOtonamiGovernedRecords",
      displayName: "harAppOtonamiGovernedRecords",
      pluralDisplayName: "harAppOtonamiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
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
  apiName: "harAppOtonamiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "harAppOtonamiDomainItems",
      displayName: "harAppOtonamiDomainItems",
      pluralDisplayName: "harAppOtonamiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarAppArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSourceFile = defineCreateObjectAction({
  objectType: objClojureScriptSource,
  apiName: "register-source-file",
  displayName: "Register Source File",
  description: "Registers a new ClojureScript source file into the Har ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    language: reqStr(),
    lineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerBuildPipeline = defineCreateObjectAction({
  objectType: objBuildPipelineRun,
  apiName: "trigger-build-pipeline",
  displayName: "Trigger Build Pipeline",
  description: "Initiates a new CI/CD build pipeline run for the Har application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runNumber: reqInt(),
    durationSeconds: reqDbl(),
    isSuccessful: reqBool(),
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
  description: "Applies a schema or data migration to the Har ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationVersion: reqStr(),
    isApplied: reqBool(),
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
  description: "Promotes a built artifact to deployable status after passing all Kotodama gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactVersion: reqStr(),
    buildStatus: reqStr(),
    isDeployable: reqBool(),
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
  displayName: "Validate Kotodama Form",
  description: "Runs validation checks against a Kotodama S-form specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formDigest: reqStr(),
    isValidated: reqBool(),
    validationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
