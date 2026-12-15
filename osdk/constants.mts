export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsuzuri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsuzuri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsuzuripdfeditor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsuzuri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsuzuri PDF Editor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for an Adobe-independent, in-browser PDF editor that processes files entirely on-device using a hybrid of pure-JS structural editing, WASM rendering, and WASM OCR." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsuzuri-pdf-editor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TsuzuriDocument": "documentId",
  "TsuzuriPage": "pageId",
  "TsuzuriEditOperation": "operationId",
  "TsuzuriOcrResult": "ocrResultId",
  "TsuzuriLibraryAsset": "assetId",
  "TsuzuriExportSession": "exportSessionId"
} as const;
export const ACTION_BINDINGS = {
  "rotate-page": {
    "objectType": "TsuzuriPage",
    "primaryKey": "pageId"
  },
  "delete-page": {
    "objectType": "TsuzuriPage",
    "primaryKey": "pageId"
  },
  "merge-document": {
    "objectType": "TsuzuriDocument",
    "primaryKey": "documentId"
  },
  "extract-pages": {
    "objectType": "TsuzuriDocument",
    "primaryKey": "documentId"
  },
  "run-ocr": {
    "objectType": "TsuzuriOcrResult",
    "primaryKey": "ocrResultId"
  },
  "export-document": {
    "objectType": "TsuzuriExportSession",
    "primaryKey": "exportSessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
