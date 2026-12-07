import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingReasonCodeInstanceRecommendation = {
  CpuOverprovisioned: "CPUOverprovisioned",
  CpuUnderprovisioned: "CPUUnderprovisioned",
  MemoryOverprovisioned: "MemoryOverprovisioned",
  MemoryUnderprovisioned: "MemoryUnderprovisioned",
  EbsThroughputOverprovisioned: "EBSThroughputOverprovisioned",
  EbsThroughputUnderprovisioned: "EBSThroughputUnderprovisioned",
  EbsiopsOverprovisioned: "EBSIOPSOverprovisioned",
  EbsiopsUnderprovisioned: "EBSIOPSUnderprovisioned",
  NetworkBandwidthOverprovisioned: "NetworkBandwidthOverprovisioned",
  NetworkBandwidthUnderprovisioned: "NetworkBandwidthUnderprovisioned",
  NetworkPpsOverprovisioned: "NetworkPPSOverprovisioned",
  NetworkPpsUnderprovisioned: "NetworkPPSUnderprovisioned",
  DiskIopsOverprovisioned: "DiskIOPSOverprovisioned",
  DiskIopsUnderprovisioned: "DiskIOPSUnderprovisioned",
  DiskThroughputOverprovisioned: "DiskThroughputOverprovisioned",
  DiskThroughputUnderprovisioned: "DiskThroughputUnderprovisioned",
  GpuUnderprovisioned: "GPUUnderprovisioned",
  GpuOverprovisioned: "GPUOverprovisioned",
  GpuMemoryUnderprovisioned: "GPUMemoryUnderprovisioned",
  GpuMemoryOverprovisioned: "GPUMemoryOverprovisioned",
} as const;
export type FindingReasonCodeInstanceRecommendation =
  | (typeof FindingReasonCodeInstanceRecommendation)[keyof typeof FindingReasonCodeInstanceRecommendation]
  | (string & {});

export const findingReasonCodeInstanceRecommendationSchema: EnumSchema<FindingReasonCodeInstanceRecommendation> =
  s.enumOf<FindingReasonCodeInstanceRecommendation>(FindingReasonCodeInstanceRecommendation);
