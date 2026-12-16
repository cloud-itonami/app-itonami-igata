export const REPO_FULL_NAME = "cloud-itonami/app-itonami-igata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-igata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.igatahpdcmegacasting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIgata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Igata HPDC Megacasting Ontology" as const;
export const ONTOLOGY_SUMMARY = "High-pressure die-casting ontology for magnesium and aluminium megacasting operations covering melt stock, casting dies, cartridges, cast parts, and attestation records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "igataHpdcMegacastingToRepositoryAnchor",
    "fromObject": "MeltStock",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "igataHpdcMegacastingToCanonicalParent",
    "fromObject": "MeltStock",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/igata-hpdc-megacasting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeltStock": "entityId",
  "CastingDie": "entityId",
  "CartridgeRecord": "entityId",
  "CastPart": "entityId",
  "DieAttestation": "entityId",
  "PartAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "qualify-melt-stock": {
    "objectType": "MeltStock",
    "primaryKey": "entityId"
  },
  "issue-die-attestation": {
    "objectType": "DieAttestation",
    "primaryKey": "entityId"
  },
  "release-cast-part": {
    "objectType": "CastPart",
    "primaryKey": "entityId"
  },
  "dispose-cartridge": {
    "objectType": "CartridgeRecord",
    "primaryKey": "entityId"
  },
  "issue-part-attestation": {
    "objectType": "PartAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
