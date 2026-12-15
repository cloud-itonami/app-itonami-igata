export const REPO_FULL_NAME = "cloud-itonami/app-itonami-igata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-igata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.igatahpdcdiecasting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIgata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Igata HPDC Die-Casting Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for high-pressure die-casting (HPDC) megacasting operations covering die lifecycle, alloy melt management, part attestation, and NDT inspection workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/igata-hpdc-die-casting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CastingDie": "dieId",
  "MeltStock": "meltBatchId",
  "CastPart": "partId",
  "DieAttestation": "attestationId",
  "PartAttestation": "partAttestationId",
  "CartridgeRecord": "cartridgeId"
} as const;
export const ACTION_BINDINGS = {
  "issue-die-attestation": {
    "objectType": "DieAttestation",
    "primaryKey": "attestationId"
  },
  "release-cast-part": {
    "objectType": "CastPart",
    "primaryKey": "partId"
  },
  "qualify-melt-stock": {
    "objectType": "MeltStock",
    "primaryKey": "meltBatchId"
  },
  "dispose-cartridge": {
    "objectType": "CartridgeRecord",
    "primaryKey": "cartridgeId"
  },
  "issue-part-attestation": {
    "objectType": "PartAttestation",
    "primaryKey": "partAttestationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
