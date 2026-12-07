import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StorageFindingReasonCode = {
  EbsVolumeAllocatedStorageUnderprovisioned: "EBSVolumeAllocatedStorageUnderprovisioned",
  EbsVolumeThroughputUnderprovisioned: "EBSVolumeThroughputUnderprovisioned",
  EbsVolumeIopsOverprovisioned: "EBSVolumeIOPSOverprovisioned",
  EbsVolumeThroughputOverprovisioned: "EBSVolumeThroughputOverprovisioned",
  NewGenerationStorageTypeAvailable: "NewGenerationStorageTypeAvailable",
  DbClusterStorageOptionAvailable: "DBClusterStorageOptionAvailable",
  DbClusterStorageSavingsAvailable: "DBClusterStorageSavingsAvailable",
} as const;
export type StorageFindingReasonCode =
  | (typeof StorageFindingReasonCode)[keyof typeof StorageFindingReasonCode]
  | (string & {});

export const storageFindingReasonCodeSchema: EnumSchema<StorageFindingReasonCode> =
  s.enumOf<StorageFindingReasonCode>(StorageFindingReasonCode);
