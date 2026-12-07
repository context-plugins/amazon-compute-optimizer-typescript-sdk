import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the utilization metric. */
export const NameRdsdbUtilizationMetric = {
  Cpu: "CPU",
  Memory: "Memory",
  EbsVolumeStorageSpaceUtilization: "EBSVolumeStorageSpaceUtilization",
  NetworkReceiveThroughput: "NetworkReceiveThroughput",
  NetworkTransmitThroughput: "NetworkTransmitThroughput",
  EbsVolumeReadIops: "EBSVolumeReadIOPS",
  EbsVolumeWriteIops: "EBSVolumeWriteIOPS",
  EbsVolumeReadThroughput: "EBSVolumeReadThroughput",
  EbsVolumeWriteThroughput: "EBSVolumeWriteThroughput",
  DatabaseConnections: "DatabaseConnections",
  StorageNetworkReceiveThroughput: "StorageNetworkReceiveThroughput",
  StorageNetworkTransmitThroughput: "StorageNetworkTransmitThroughput",
  AuroraMemoryHealthState: "AuroraMemoryHealthState",
  AuroraMemoryNumDeclinedSql: "AuroraMemoryNumDeclinedSql",
  AuroraMemoryNumKillConnTotal: "AuroraMemoryNumKillConnTotal",
  AuroraMemoryNumKillQueryTotal: "AuroraMemoryNumKillQueryTotal",
  ReadIopsEphemeralStorage: "ReadIOPSEphemeralStorage",
  WriteIopsEphemeralStorage: "WriteIOPSEphemeralStorage",
  VolumeReadIoPs: "VolumeReadIOPs",
  VolumeBytesUsed: "VolumeBytesUsed",
  VolumeWriteIoPs: "VolumeWriteIOPs",
} as const;
export type NameRdsdbUtilizationMetric =
  | (typeof NameRdsdbUtilizationMetric)[keyof typeof NameRdsdbUtilizationMetric]
  | (string & {});

export const nameRdsdbUtilizationMetricSchema: EnumSchema<NameRdsdbUtilizationMetric> =
  s.enumOf<NameRdsdbUtilizationMetric>(NameRdsdbUtilizationMetric);
