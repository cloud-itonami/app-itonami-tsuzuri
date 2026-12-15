import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace exportDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exportedAt: {
      displayName: 'ExportedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    exportSessionId: {
      displayName: 'ExportSessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnDeviceOnly: {
      displayName: 'IsOnDeviceOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputFileName: {
      displayName: 'OutputFileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputSizeBytes: {
      displayName: 'OutputSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Finalize all pending edits and produce a downloadable PDF export entirely on-device.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exportedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly exportSessionId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnDeviceOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputFileName: ActionParam.PrimitiveType<'string'>;

    readonly outputSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize all pending edits and produce a downloadable PDF export entirely on-device.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: exportDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<exportDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize all pending edits and produce a downloadable PDF export entirely on-device.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} exportedAt
 * @param {ActionParam.PrimitiveType<"string">} exportSessionId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnDeviceOnly]
 * @param {ActionParam.PrimitiveType<"string">} outputFileName
 * @param {ActionParam.PrimitiveType<"integer">} outputSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface exportDocument extends ActionDefinition<exportDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'exportDocument';
    description: 'Finalize all pending edits and produce a downloadable PDF export entirely on-device.';
    displayName: 'Export Document';
    modifiedEntities: {
      TsuzuriExportSession: {
        created: true;
        modified: false;
      };
    };
    parameters: exportDocument.ParamsDefinition;
    rid: 'ri.action.export-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'export-document';

    signatures: exportDocument.Signatures;
  };
  apiName: 'exportDocument';
  type: 'action';
  unsanitizedApiName: 'export-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const exportDocument: exportDocument = {
  apiName: 'exportDocument',
  type: 'action',
  unsanitizedApiName: 'export-document',
  osdkMetadata: $osdkMetadata,
};
