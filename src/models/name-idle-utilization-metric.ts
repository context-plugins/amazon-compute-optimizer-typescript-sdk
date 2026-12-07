import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the utilization metric. */
export const NameIdleUtilizationMetric = {
  Cpu: "CPU",
  Memory: "Memory",
  NetworkOutBytesPerSecond: "NetworkOutBytesPerSecond",
  NetworkInBytesPerSecond: "NetworkInBytesPerSecond",
  DatabaseConnections: "DatabaseConnections",
  EbsVolumeReadIops: "EBSVolumeReadIOPS",
  EbsVolumeWriteIops: "EBSVolumeWriteIOPS",
  VolumeReadOpsPerSecond: "VolumeReadOpsPerSecond",
  VolumeWriteOpsPerSecond: "VolumeWriteOpsPerSecond",
  ActiveConnectionCount: "ActiveConnectionCount",
  PacketsInFromSource: "PacketsInFromSource",
  PacketsInFromDestination: "PacketsInFromDestination",
  ConsumedReadCapacityUnits: "ConsumedReadCapacityUnits",
  ConsumedWriteCapacityUnits: "ConsumedWriteCapacityUnits",
  ConsumedChangeDataCaptureUnits: "ConsumedChangeDataCaptureUnits",
  NewConnections: "NewConnections",
  EngineCpuUtilization: "EngineCPUUtilization",
  CacheHits: "CacheHits",
  CacheMisses: "CacheMisses",
  KeyspaceHits: "KeyspaceHits",
  KeyspaceMisses: "KeyspaceMisses",
  IsIdle: "IsIdle",
  UserConnected: "UserConnected",
  Invocations: "Invocations",
  GetTypeCmds: "GetTypeCmds",
  SetTypeCmds: "SetTypeCmds",
  ElastiCacheProcessingUnits: "ElastiCacheProcessingUnits",
  CurrConnections: "CurrConnections",
} as const;
export type NameIdleUtilizationMetric =
  | (typeof NameIdleUtilizationMetric)[keyof typeof NameIdleUtilizationMetric]
  | (string & {});

export const nameIdleUtilizationMetricSchema: EnumSchema<NameIdleUtilizationMetric> =
  s.enumOf<NameIdleUtilizationMetric>(NameIdleUtilizationMetric);
