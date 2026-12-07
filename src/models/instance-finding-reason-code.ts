import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InstanceFindingReasonCode = {
  CpuOverprovisioned: "CPUOverprovisioned",
  NetworkBandwidthOverprovisioned: "NetworkBandwidthOverprovisioned",
  EbsiopsOverprovisioned: "EBSIOPSOverprovisioned",
  EbsiopsUnderprovisioned: "EBSIOPSUnderprovisioned",
  EbsThroughputOverprovisioned: "EBSThroughputOverprovisioned",
  CpuUnderprovisioned: "CPUUnderprovisioned",
  NetworkBandwidthUnderprovisioned: "NetworkBandwidthUnderprovisioned",
  EbsThroughputUnderprovisioned: "EBSThroughputUnderprovisioned",
  NewGenerationDbInstanceClassAvailable: "NewGenerationDBInstanceClassAvailable",
  NewEngineVersionAvailable: "NewEngineVersionAvailable",
  DbClusterWriterUnderprovisioned: "DBClusterWriterUnderprovisioned",
  MemoryUnderprovisioned: "MemoryUnderprovisioned",
  InstanceStorageReadIopsUnderprovisioned: "InstanceStorageReadIOPSUnderprovisioned",
  InstanceStorageWriteIopsUnderprovisioned: "InstanceStorageWriteIOPSUnderprovisioned",
} as const;
export type InstanceFindingReasonCode =
  | (typeof InstanceFindingReasonCode)[keyof typeof InstanceFindingReasonCode]
  | (string & {});

export const instanceFindingReasonCodeSchema: EnumSchema<InstanceFindingReasonCode> =
  s.enumOf<InstanceFindingReasonCode>(InstanceFindingReasonCode);
