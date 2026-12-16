<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsuzuri — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsuzuri-v1`
- **Display Name**: Tsuzuri PDF Editor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsuzuriPdfEditorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsuzuriPdfEditorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TsuzuriDocument` (PK: `entityId`) — A PDF document loaded into the Tsuzuri editor for in-browser manipulation.
- `TsuzuriPage` (PK: `entityId`) — An individual page within a Tsuzuri document, supporting rotation, deletion, and reordering.
- `TsuzuriEditOperation` (PK: `entityId`) — A recorded structural edit operation (rotate, delete, merge, reorder) applied to a document.
- `TsuzuriOcrResult` (PK: `entityId`) — OCR extraction output from a scanned PDF page using tesseract.js WASM engine.
- `TsuzuriExportSession` (PK: `entityId`) — A session tracking the export or download of a modified PDF back to the user's device.
- `TsuzuriLibraryAsset` (PK: `entityId`) — A reusable asset (font, template, or vendor library) managed within the Tsuzuri editor environment.
