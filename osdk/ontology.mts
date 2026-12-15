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
  description: "Common governed interface for cloud-itonami/app-itonami-igata under ADR-2608130100 and ADR-0093.",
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

export const objCastingDie = defineObject({
  apiName: "CastingDie",
  displayName: "Casting Die (鋳型)",
  pluralDisplayName: "Casting Die (鋳型)s",
  description: "A high-pressure die-casting die/mold used for forming aluminum structural components under clamp force.",
  primaryKeyPropertyApiName: "dieId",
  titlePropertyApiName: "dieId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dieId: str(),
    dieDesignation: str(),
    clampForceTon: dbl(),
    alloyGrade: str(),
    maxPartMassKg: dbl(),
    dieLengthMm: dbl(),
    dieWidthMm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeltStock = defineObject({
  apiName: "MeltStock",
  displayName: "Melt Stock (溶湯)",
  pluralDisplayName: "Melt Stock (溶湯)s",
  description: "A batch of molten aluminum-silicon alloy prepared for HPDC casting.",
  primaryKeyPropertyApiName: "meltBatchId",
  titlePropertyApiName: "meltBatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    meltBatchId: str(),
    alloyComposition: str(),
    meltTemperatureC: dbl(),
    batchMassKg: dbl(),
    hydrogenContentPpm: dbl(),
    pourDate: ts(),
    isQualified: bool(),
    cartridgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCastPart = defineObject({
  apiName: "CastPart",
  displayName: "Cast Part (鋳造品)",
  pluralDisplayName: "Cast Part (鋳造品)s",
  description: "A single cast aluminum structural component produced via HPDC.",
  primaryKeyPropertyApiName: "partId",
  titlePropertyApiName: "partId",
  implementsInterfaces: interfaceMapping,
  properties: {
    partId: str(),
    partDesignation: str(),
    partMassKg: dbl(),
    castDate: ts(),
    trimDate: ts(),
    ndtResult: str(),
    isAttested: bool(),
    dieId: str(),
    meltBatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDieAttestation = defineObject({
  apiName: "DieAttestation",
  displayName: "Die Attestation (鋳型証書)",
  pluralDisplayName: "Die Attestation (鋳型証書)s",
  description: "A formal attestation record certifying the condition and qualification of a casting die.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    attestationDate: ts(),
    inspectorId: str(),
    attestationResult: str(),
    notes: str(),
    nextReviewDate: ts(),
    dieId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartAttestation = defineObject({
  apiName: "PartAttestation",
  displayName: "Part Attestation (部品証書)",
  pluralDisplayName: "Part Attestation (部品証書)s",
  description: "A formal attestation record certifying the quality and conformity of a cast part.",
  primaryKeyPropertyApiName: "partAttestationId",
  titlePropertyApiName: "partAttestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    partAttestationId: str(),
    attestationDate: ts(),
    inspectorId: str(),
    conformanceGrade: str(),
    alloyAttestationRef: str(),
    isReleased: bool(),
    partId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCartridgeRecord = defineObject({
  apiName: "CartridgeRecord",
  displayName: "Cartridge Record (カートリッジ記録)",
  pluralDisplayName: "Cartridge Record (カートリッジ記録)s",
  description: "A record tracking the lifecycle of a magnesium or alloy cartridge used in the HPDC process.",
  primaryKeyPropertyApiName: "cartridgeId",
  titlePropertyApiName: "cartridgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cartridgeId: str(),
    cartridgeType: str(),
    fillDate: ts(),
    eolDate: ts(),
    usageCount: int(),
    isDisposed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDieProducesPart = defineLink({
  apiName: "dieProducesPart",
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
  manyForeignKeyProperty: "dieId",
});

export const linkMeltStockFeedsPart = defineLink({
  apiName: "meltStockFeedsPart",
  one: {
    object: objMeltStock,
    metadata: {
      apiName: "fedParts",
      displayName: "fedParts",
      pluralDisplayName: "fedParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCastPart,
    metadata: {
      apiName: "sourceMeltStock",
      displayName: "sourceMeltStock",
      pluralDisplayName: "sourceMeltStock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "meltBatchId",
});

export const linkDieHasAttestation = defineLink({
  apiName: "dieHasAttestation",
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
  manyForeignKeyProperty: "dieId",
});

export const linkPartHasAttestation = defineLink({
  apiName: "partHasAttestation",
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
  manyForeignKeyProperty: "partId",
});

export const linkCartridgeUsedInMelt = defineLink({
  apiName: "cartridgeUsedInMelt",
  one: {
    object: objCartridgeRecord,
    metadata: {
      apiName: "usedInMeltBatches",
      displayName: "usedInMeltBatches",
      pluralDisplayName: "usedInMeltBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeltStock,
    metadata: {
      apiName: "sourceCartridge",
      displayName: "sourceCartridge",
      pluralDisplayName: "sourceCartridge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cartridgeId",
});

export const actionIssueDieAttestation = defineCreateObjectAction({
  objectType: objDieAttestation,
  apiName: "issue-die-attestation",
  displayName: "Issue Die Attestation",
  description: "Issue a formal attestation certifying the condition and qualification of a casting die.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    attestationDate: reqTs(),
    inspectorId: reqStr(),
    attestationResult: reqStr(),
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
  description: "Mark a cast part as released for downstream use after passing NDT and trim QC.",
  status: "active",
  parameterConfiguration: {
    partId: reqStr(),
    partDesignation: reqStr(),
    partMassKg: reqDbl(),
    castDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQualifyMeltStock = defineCreateObjectAction({
  objectType: objMeltStock,
  apiName: "qualify-melt-stock",
  displayName: "Qualify Melt Stock",
  description: "Mark a melt batch as quality-qualified based on hydrogen content and temperature checks.",
  status: "active",
  parameterConfiguration: {
    meltBatchId: reqStr(),
    alloyComposition: reqStr(),
    meltTemperatureC: reqDbl(),
    batchMassKg: reqDbl(),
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
  description: "Record end-of-life disposal of a cartridge and increment usage tracking.",
  status: "active",
  parameterConfiguration: {
    cartridgeId: reqStr(),
    cartridgeType: reqStr(),
    fillDate: reqTs(),
    eolDate: reqTs(),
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
  description: "Issue a formal attestation certifying the quality and conformity of a cast part.",
  status: "active",
  parameterConfiguration: {
    partAttestationId: reqStr(),
    attestationDate: reqTs(),
    inspectorId: reqStr(),
    conformanceGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
