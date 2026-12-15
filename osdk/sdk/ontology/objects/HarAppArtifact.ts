import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BuildPipelineRun } from './BuildPipelineRun.js';
import type { KotodamaForm } from './KotodamaForm.js';
import type { ClojureScriptSource } from './ClojureScriptSource.js';
import type { MigrationRecord } from './MigrationRecord.js';
import type { ProjectManifest } from './ProjectManifest.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HarAppArtifact {
  export type PropertyKeys =
    | 'appSlug'
    | 'artifactId'
    | 'buildVersion'
    | 'bundleSizeBytes'
    | 'compiledAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeployable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingForms: KotodamaForm.ObjectSet;
    readonly manifestedArtifacts: ProjectManifest.ObjectSet;
    readonly migrationRecords: MigrationRecord.ObjectSet;
    readonly producingRuns: $SingleLinkAccessor<BuildPipelineRun>;
    readonly sourceFiles: ClojureScriptSource.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppSlug'
     */
    readonly appSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildVersion'
     */
    readonly buildVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BundleSizeBytes'
     */
    readonly bundleSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompiledAt'
     */
    readonly compiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeployable'
     */
    readonly isDeployable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HarAppArtifact, HarAppArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarAppArtifact.Props = keyof HarAppArtifact.Props,
  > = $Osdk.Instance<HarAppArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarAppArtifact.Props = keyof HarAppArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HarAppArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HarAppArtifact';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HarAppArtifact.ObjectSet;
    props: HarAppArtifact.Props;
    linksType: HarAppArtifact.Links;
    strictProps: HarAppArtifact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HarAppArtifact';
    description: 'A deployable ClojureScript application artifact produced by the Har build pipeline.';
    displayName: 'Har App Artifact';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governingForms: $ObjectMetadata.Link<KotodamaForm, true>;
      manifestedArtifacts: $ObjectMetadata.Link<ProjectManifest, true>;
      migrationRecords: $ObjectMetadata.Link<MigrationRecord, true>;
      producingRuns: $ObjectMetadata.Link<BuildPipelineRun, false>;
      sourceFiles: $ObjectMetadata.Link<ClojureScriptSource, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppSlug'
       */
      appSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildVersion'
       */
      buildVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BundleSizeBytes'
       */
      bundleSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompiledAt'
       */
      compiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeployable'
       */
      isDeployable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HarAppArtifact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HarAppArtifact = {
  type: 'object',
  apiName: 'HarAppArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HarAppArtifact',
  },
} satisfies HarAppArtifact & { internalDoNotUseMetadata: { rid: string } } as HarAppArtifact;
