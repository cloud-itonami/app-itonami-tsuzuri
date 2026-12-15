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
  description: "Common governed interface for cloud-itonami/app-itonami-tsuzuri under ADR-2608130100 and ADR-0093.",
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

export const objTsuzuriDocument = defineObject({
  apiName: "TsuzuriDocument",
  displayName: "Tsuzuri Document",
  pluralDisplayName: "Tsuzuri Documents",
  description: "A PDF document loaded into the editor session, processed entirely within the browser without server transmission.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    fileName: str(),
    fileSizeBytes: int(),
    pageCount: int(),
    isScanned: bool(),
    loadedAt: ts(),
    assetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsuzuriPage = defineObject({
  apiName: "TsuzuriPage",
  displayName: "Tsuzuri Page",
  pluralDisplayName: "Tsuzuri Pages",
  description: "An individual page within a TsuzuriDocument, supporting rotation, deletion, reordering, and text overlay operations.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    pageNumber: int(),
    rotationDegrees: int(),
    isDeleted: bool(),
    hasOcrText: bool(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsuzuriEditOperation = defineObject({
  apiName: "TsuzuriEditOperation",
  displayName: "Tsuzuri Edit Operation",
  pluralDisplayName: "Tsuzuri Edit Operations",
  description: "A discrete structural edit action applied to a document, such as page rotation, deletion, merging, or text annotation.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    targetPageIds: str(),
    appliedAt: ts(),
    isReversible: bool(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsuzuriOcrResult = defineObject({
  apiName: "TsuzuriOcrResult",
  displayName: "Tsuzuri OCR Result",
  pluralDisplayName: "Tsuzuri OCR Results",
  description: "Text extraction result produced by tesseract.js WASM engine for a scanned PDF page.",
  primaryKeyPropertyApiName: "ocrResultId",
  titlePropertyApiName: "ocrResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ocrResultId: str(),
    extractedText: str(),
    confidenceScore: dbl(),
    language: str(),
    processedAt: ts(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsuzuriLibraryAsset = defineObject({
  apiName: "TsuzuriLibraryAsset",
  displayName: "Tsuzuri Library Asset",
  pluralDisplayName: "Tsuzuri Library Assets",
  description: "A runtime dependency (pdf-lib, pdfjs-dist, tesseract.js) loaded into the editor environment, tracked for license and WASM compliance.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    libraryName: str(),
    libraryVersion: str(),
    licenseType: str(),
    usesWasm: bool(),
    isVendored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsuzuriExportSession = defineObject({
  apiName: "TsuzuriExportSession",
  displayName: "Tsuzuri Export Session",
  pluralDisplayName: "Tsuzuri Export Sessions",
  description: "A record of a document export or download event, capturing the final output state after all edits have been applied.",
  primaryKeyPropertyApiName: "exportSessionId",
  titlePropertyApiName: "exportSessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    exportSessionId: str(),
    outputFileName: str(),
    outputSizeBytes: int(),
    exportedAt: ts(),
    isOnDeviceOnly: bool(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentContainsPage = defineLink({
  apiName: "documentContainsPage",
  one: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriPage,
    metadata: {
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkPageHasOcrResult = defineLink({
  apiName: "pageHasOcrResult",
  one: {
    object: objTsuzuriPage,
    metadata: {
      apiName: "ocrResults",
      displayName: "ocrResults",
      pluralDisplayName: "ocrResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriOcrResult,
    metadata: {
      apiName: "sourcePage",
      displayName: "sourcePage",
      pluralDisplayName: "sourcePage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkDocumentHasEditOperations = defineLink({
  apiName: "documentHasEditOperations",
  one: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "editOperations",
      displayName: "editOperations",
      pluralDisplayName: "editOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriEditOperation,
    metadata: {
      apiName: "targetDocument",
      displayName: "targetDocument",
      pluralDisplayName: "targetDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkDocumentHasExportSession = defineLink({
  apiName: "documentHasExportSession",
  one: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "exportSessions",
      displayName: "exportSessions",
      pluralDisplayName: "exportSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriExportSession,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkLibraryAssetSupportsDocument = defineLink({
  apiName: "libraryAssetSupportsDocument",
  one: {
    object: objTsuzuriLibraryAsset,
    metadata: {
      apiName: "supportedDocuments",
      displayName: "supportedDocuments",
      pluralDisplayName: "supportedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "supportingAsset",
      displayName: "supportingAsset",
      pluralDisplayName: "supportingAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assetId",
});

export const actionRotatePage = defineCreateObjectAction({
  objectType: objTsuzuriPage,
  apiName: "rotate-page",
  displayName: "Rotate Page",
  description: "Apply a 90-degree rotation to a specific page within the document.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    pageNumber: reqInt(),
    rotationDegrees: reqInt(),
    isDeleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeletePage = defineCreateObjectAction({
  objectType: objTsuzuriPage,
  apiName: "delete-page",
  displayName: "Delete Page",
  description: "Mark a page for deletion from the document structure.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    pageNumber: reqInt(),
    rotationDegrees: reqInt(),
    isDeleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMergeDocument = defineCreateObjectAction({
  objectType: objTsuzuriDocument,
  apiName: "merge-document",
  displayName: "Merge Document",
  description: "Append pages from a secondary PDF document to the end of the current document.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    fileName: reqStr(),
    fileSizeBytes: reqInt(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractPages = defineCreateObjectAction({
  objectType: objTsuzuriDocument,
  apiName: "extract-pages",
  displayName: "Extract Pages",
  description: "Extract a specified page range (e.g., 1-3,5) into a separate downloadable PDF.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    fileName: reqStr(),
    fileSizeBytes: reqInt(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunOcr = defineCreateObjectAction({
  objectType: objTsuzuriOcrResult,
  apiName: "run-ocr",
  displayName: "Run OCR",
  description: "Initiate tesseract.js WASM-based OCR processing on selected pages to extract text.",
  status: "active",
  parameterConfiguration: {
    ocrResultId: reqStr(),
    extractedText: reqStr(),
    confidenceScore: reqDbl(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportDocument = defineCreateObjectAction({
  objectType: objTsuzuriExportSession,
  apiName: "export-document",
  displayName: "Export Document",
  description: "Finalize all pending edits and produce a downloadable PDF export entirely on-device.",
  status: "active",
  parameterConfiguration: {
    exportSessionId: reqStr(),
    outputFileName: reqStr(),
    outputSizeBytes: reqInt(),
    exportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
