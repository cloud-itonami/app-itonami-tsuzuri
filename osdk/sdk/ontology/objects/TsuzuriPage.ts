import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TsuzuriDocument } from './TsuzuriDocument.js';
import type { TsuzuriOcrResult } from './TsuzuriOcrResult.js';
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

export namespace TsuzuriPage {
  export type PropertyKeys =
    | 'createdAt'
    | 'documentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasOcrText'
    | 'isDeleted'
    | 'pageId'
    | 'pageNumber'
    | 'rotationDegrees'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ocrResults: TsuzuriOcrResult.ObjectSet;
    readonly parentDocument: $SingleLinkAccessor<TsuzuriDocument>;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasOcrText'
     */
    readonly hasOcrText: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeleted'
     */
    readonly isDeleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageNumber'
     */
    readonly pageNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RotationDegrees'
     */
    readonly rotationDegrees: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TsuzuriPage, TsuzuriPage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsuzuriPage.Props = keyof TsuzuriPage.Props,
  > = $Osdk.Instance<TsuzuriPage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsuzuriPage.Props = keyof TsuzuriPage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsuzuriPage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsuzuriPage';
  primaryKeyApiName: 'pageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsuzuriPage.ObjectSet;
    props: TsuzuriPage.Props;
    linksType: TsuzuriPage.Links;
    strictProps: TsuzuriPage.StrictProps;
    requiredProps: 'pageId';
    apiName: 'TsuzuriPage';
    description: 'An individual page within a TsuzuriDocument, supporting rotation, deletion, reordering, and text overlay operations.';
    displayName: 'Tsuzuri Page';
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
      ocrResults: $ObjectMetadata.Link<TsuzuriOcrResult, true>;
      parentDocument: $ObjectMetadata.Link<TsuzuriDocument, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pageId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasOcrText'
       */
      hasOcrText: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeleted'
       */
      isDeleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageNumber'
       */
      pageNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RotationDegrees'
       */
      rotationDegrees: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.TsuzuriPage';
    status: 'ACTIVE';
    titleProperty: 'pageId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsuzuriPage = {
  type: 'object',
  apiName: 'TsuzuriPage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsuzuriPage',
  },
} satisfies TsuzuriPage & { internalDoNotUseMetadata: { rid: string } } as TsuzuriPage;
