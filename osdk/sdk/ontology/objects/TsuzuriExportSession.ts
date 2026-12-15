import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TsuzuriDocument } from './TsuzuriDocument.js';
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

export namespace TsuzuriExportSession {
  export type PropertyKeys =
    | 'createdAt'
    | 'documentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'exportedAt'
    | 'exportSessionId'
    | 'governanceStatus'
    | 'isOnDeviceOnly'
    | 'outputFileName'
    | 'outputSizeBytes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceDocument: $SingleLinkAccessor<TsuzuriDocument>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExportedAt'
     */
    readonly exportedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExportSessionId'
     */
    readonly exportSessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOnDeviceOnly'
     */
    readonly isOnDeviceOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputFileName'
     */
    readonly outputFileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputSizeBytes'
     */
    readonly outputSizeBytes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TsuzuriExportSession, TsuzuriExportSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsuzuriExportSession.Props = keyof TsuzuriExportSession.Props,
  > = $Osdk.Instance<TsuzuriExportSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsuzuriExportSession.Props = keyof TsuzuriExportSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsuzuriExportSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsuzuriExportSession';
  primaryKeyApiName: 'exportSessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsuzuriExportSession.ObjectSet;
    props: TsuzuriExportSession.Props;
    linksType: TsuzuriExportSession.Links;
    strictProps: TsuzuriExportSession.StrictProps;
    requiredProps: 'exportSessionId';
    apiName: 'TsuzuriExportSession';
    description: 'A record of a document export or download event, capturing the final output state after all edits have been applied.';
    displayName: 'Tsuzuri Export Session';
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
      sourceDocument: $ObjectMetadata.Link<TsuzuriDocument, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'exportSessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExportedAt'
       */
      exportedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExportSessionId'
       */
      exportSessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOnDeviceOnly'
       */
      isOnDeviceOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputFileName'
       */
      outputFileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputSizeBytes'
       */
      outputSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.TsuzuriExportSession';
    status: 'ACTIVE';
    titleProperty: 'exportSessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsuzuriExportSession = {
  type: 'object',
  apiName: 'TsuzuriExportSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'exportSessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsuzuriExportSession',
  },
} satisfies TsuzuriExportSession & { internalDoNotUseMetadata: { rid: string } } as TsuzuriExportSession;
