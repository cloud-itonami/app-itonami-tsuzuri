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

export const objTsuzuriDocument = defineObject({
  apiName: "TsuzuriDocument",
  displayName: "Tsuzuri Document",
  pluralDisplayName: "Tsuzuri Documents",
  description: "A PDF document loaded into the Tsuzuri editor for in-browser manipulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    fileSizeBytes: int(),
    pageCount: int(),
    isEncrypted: bool(),
    loadedAt: ts(),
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

export const objTsuzuriPage = defineObject({
  apiName: "TsuzuriPage",
  displayName: "Tsuzuri Page",
  pluralDisplayName: "Tsuzuri Pages",
  description: "An individual page within a Tsuzuri document, supporting rotation, deletion, and reordering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageNumber: int(),
    rotationDegrees: int(),
    isDeleted: bool(),
    hasOcrText: bool(),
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

export const objTsuzuriEditOperation = defineObject({
  apiName: "TsuzuriEditOperation",
  displayName: "Tsuzuri Edit Operation",
  pluralDisplayName: "Tsuzuri Edit Operations",
  description: "A recorded structural edit operation (rotate, delete, merge, reorder) applied to a document.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    targetPageNumber: int(),
    appliedAt: ts(),
    isReversible: bool(),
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

export const objTsuzuriOcrResult = defineObject({
  apiName: "TsuzuriOcrResult",
  displayName: "Tsuzuri OCR Result",
  pluralDisplayName: "Tsuzuri OCR Results",
  description: "OCR extraction output from a scanned PDF page using tesseract.js WASM engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    extractedText: str(),
    confidenceScore: dbl(),
    languageCode: str(),
    processedAt: ts(),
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

export const objTsuzuriExportSession = defineObject({
  apiName: "TsuzuriExportSession",
  displayName: "Tsuzuri Export Session",
  pluralDisplayName: "Tsuzuri Export Sessions",
  description: "A session tracking the export or download of a modified PDF back to the user's device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputFileName: str(),
    outputSizeBytes: int(),
    isCompleted: bool(),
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

export const objTsuzuriLibraryAsset = defineObject({
  apiName: "TsuzuriLibraryAsset",
  displayName: "Tsuzuri Library Asset",
  pluralDisplayName: "Tsuzuri Library Assets",
  description: "A reusable asset (font, template, or vendor library) managed within the Tsuzuri editor environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetCategory: str(),
    licenseIdentifier: str(),
    isVendored: bool(),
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
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentHasEditOperation = defineLink({
  apiName: "documentHasEditOperation",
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
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "parentPage",
      displayName: "parentPage",
      pluralDisplayName: "parentPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentUsesLibraryAsset = defineLink({
  apiName: "documentUsesLibraryAsset",
  one: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "libraryAssets",
      displayName: "libraryAssets",
      pluralDisplayName: "libraryAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriLibraryAsset,
    metadata: {
      apiName: "parentDocument",
      displayName: "parentDocument",
      pluralDisplayName: "parentDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsuzuriPdfEditorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsuzuriPdfEditorGovernedRecords",
      displayName: "tsuzuriPdfEditorGovernedRecords",
      pluralDisplayName: "tsuzuriPdfEditorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriDocument,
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
  apiName: "tsuzuriPdfEditorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsuzuriPdfEditorDomainItems",
      displayName: "tsuzuriPdfEditorDomainItems",
      pluralDisplayName: "tsuzuriPdfEditorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsuzuriDocument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRotatePage = defineCreateObjectAction({
  objectType: objTsuzuriPage,
  apiName: "rotate-page",
  displayName: "Rotate Page",
  description: "Apply a 90-degree rotation to a specific page within the document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
    entityId: reqStr(),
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

export const actionRunOcr = defineCreateObjectAction({
  objectType: objTsuzuriOcrResult,
  apiName: "run-ocr",
  displayName: "Run OCR",
  description: "Trigger tesseract.js WASM OCR extraction on a page to produce text output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    extractedText: reqStr(),
    confidenceScore: reqDbl(),
    languageCode: reqStr(),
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
  description: "Initiate a new export session to produce a downloadable PDF from the edited document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputFileName: reqStr(),
    outputSizeBytes: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMergeDocument = defineCreateObjectAction({
  objectType: objTsuzuriEditOperation,
  apiName: "merge-document",
  displayName: "Merge Document",
  description: "Record a merge operation that appends pages from a secondary PDF to the current document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    targetPageNumber: reqInt(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
