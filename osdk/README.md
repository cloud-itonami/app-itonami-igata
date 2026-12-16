<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-igata — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-igata-v1`
- **Display Name**: Igata HPDC Megacasting Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `igataHpdcMegacastingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `igataHpdcMegacastingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MeltStock` (PK: `entityId`) — A batch of molten alloy (Al-Si or Mg) prepared for casting, tracked from raw input through qualification.
- `CastingDie` (PK: `entityId`) — A high-pressure die-casting die or mold assembly rated for clamping force and shot count.
- `CartridgeRecord` (PK: `entityId`) — A magnesium alloy cartridge used in HPDC feedstock handling, tracked through its lifecycle from handling to end-of-life.
- `CastPart` (PK: `entityId`) — A single cast component produced from a die shot, representing a structural element such as a wadachi body section or tatekata frame.
- `DieAttestation` (PK: `entityId`) — An attestation record certifying the operational readiness and inspection status of a casting die.
- `PartAttestation` (PK: `entityId`) — An attestation record certifying the quality and conformance of a cast part against specification.
