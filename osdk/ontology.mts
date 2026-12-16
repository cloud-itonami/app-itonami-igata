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

export const objMeltStock = defineObject({
  apiName: "MeltStock",
  displayName: "Melt Stock",
  pluralDisplayName: "Melt Stocks",
  description: "A batch of molten alloy (Al-Si or Mg) prepared for casting, tracked from raw input through qualification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alloyGrade: str(),
    massKg: dbl(),
    pourTemperatureC: dbl(),
    qualificationStatus: str(),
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

export const objCastingDie = defineObject({
  apiName: "CastingDie",
  displayName: "Casting Die",
  pluralDisplayName: "Casting Dies",
  description: "A high-pressure die-casting die or mold assembly rated for clamping force and shot count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dieSerial: str(),
    clampForceTon: int(),
    maxShotCount: int(),
    currentShotCount: int(),
    isOperational: bool(),
    lastInspectionAt: ts(),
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

export const objCartridgeRecord = defineObject({
  apiName: "CartridgeRecord",
  displayName: "Cartridge Record",
  pluralDisplayName: "Cartridge Records",
  description: "A magnesium alloy cartridge used in HPDC feedstock handling, tracked through its lifecycle from handling to end-of-life.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cartridgeSerial: str(),
    fillMassKg: dbl(),
    handlingState: str(),
    isDisposed: bool(),
    disposalTimestamp: ts(),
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

export const objCastPart = defineObject({
  apiName: "CastPart",
  displayName: "Cast Part",
  pluralDisplayName: "Cast Parts",
  description: "A single cast component produced from a die shot, representing a structural element such as a wadachi body section or tatekata frame.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    massKg: dbl(),
    trimQcResult: str(),
    ndtResult: str(),
    heatTreatmentProfile: str(),
    producedAt: ts(),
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

export const objDieAttestation = defineObject({
  apiName: "DieAttestation",
  displayName: "Die Attestation",
  pluralDisplayName: "Die Attestations",
  description: "An attestation record certifying the operational readiness and inspection status of a casting die.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    isVerified: bool(),
    issuedAt: ts(),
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

export const objPartAttestation = defineObject({
  apiName: "PartAttestation",
  displayName: "Part Attestation",
  pluralDisplayName: "Part Attestations",
  description: "An attestation record certifying the quality and conformance of a cast part against specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    conformanceGrade: str(),
    isEgressPermitted: bool(),
    issuedAt: ts(),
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

export const linkMeltStockFeedsDie = defineLink({
  apiName: "meltStockFeedsDie",
  one: {
    object: objMeltStock,
    metadata: {
      apiName: "feedingMeltStocks",
      displayName: "feedingMeltStocks",
      pluralDisplayName: "feedingMeltStocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCastingDie,
    metadata: {
      apiName: "fedByMeltStocks",
      displayName: "fedByMeltStocks",
      pluralDisplayName: "fedByMeltStocks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCartridgeFeedsMeltStock = defineLink({
  apiName: "cartridgeFeedsMeltStock",
  one: {
    object: objCartridgeRecord,
    metadata: {
      apiName: "feedingCartridges",
      displayName: "feedingCartridges",
      pluralDisplayName: "feedingCartridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltStock,
    metadata: {
      apiName: "fedByCartridges",
      displayName: "fedByCartridges",
      pluralDisplayName: "fedByCartridges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDieProducesCastPart = defineLink({
  apiName: "dieProducesCastPart",
  one: {
    object: objCastingDie,
    metadata: {
      apiName: "producedParts",
      displayName: "producedParts",
      pluralDisplayName: "producedParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCastPart,
    metadata: {
      apiName: "producingDie",
      displayName: "producingDie",
      pluralDisplayName: "producingDie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDieAttestedByDieAttestation = defineLink({
  apiName: "dieAttestedByDieAttestation",
  one: {
    object: objCastingDie,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDieAttestation,
    metadata: {
      apiName: "attestedDie",
      displayName: "attestedDie",
      pluralDisplayName: "attestedDie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCastPartAttestedByPartAttestation = defineLink({
  apiName: "castPartAttestedByPartAttestation",
  one: {
    object: objCastPart,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartAttestation,
    metadata: {
      apiName: "attestedPart",
      displayName: "attestedPart",
      pluralDisplayName: "attestedPart",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "igataHpdcMegacastingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "igataHpdcMegacastingGovernedRecords",
      displayName: "igataHpdcMegacastingGovernedRecords",
      pluralDisplayName: "igataHpdcMegacastingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltStock,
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
  apiName: "igataHpdcMegacastingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "igataHpdcMegacastingDomainItems",
      displayName: "igataHpdcMegacastingDomainItems",
      pluralDisplayName: "igataHpdcMegacastingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltStock,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionQualifyMeltStock = defineCreateObjectAction({
  objectType: objMeltStock,
  apiName: "qualify-melt-stock",
  displayName: "Qualify Melt Stock",
  description: "Transitions a melt stock batch from PENDING to QUALIFIED after alloy composition and temperature verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alloyGrade: reqStr(),
    massKg: reqDbl(),
    pourTemperatureC: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDieAttestation = defineCreateObjectAction({
  objectType: objDieAttestation,
  apiName: "issue-die-attestation",
  displayName: "Issue Die Attestation",
  description: "Issues a new attestation for a casting die after NDT inspection and shot-count validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    isVerified: reqBool(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseCastPart = defineCreateObjectAction({
  objectType: objCastPart,
  apiName: "release-cast-part",
  displayName: "Release Cast Part",
  description: "Releases a cast part from production after trim QC and NDT inspection pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    massKg: reqDbl(),
    trimQcResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisposeCartridge = defineCreateObjectAction({
  objectType: objCartridgeRecord,
  apiName: "dispose-cartridge",
  displayName: "Dispose Cartridge",
  description: "Marks a magnesium cartridge as disposed at end-of-life and records the disposal timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cartridgeSerial: reqStr(),
    fillMassKg: reqDbl(),
    handlingState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePartAttestation = defineCreateObjectAction({
  objectType: objPartAttestation,
  apiName: "issue-part-attestation",
  displayName: "Issue Part Attestation",
  description: "Issues a conformance attestation for a released cast part with egress permission flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    conformanceGrade: reqStr(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
