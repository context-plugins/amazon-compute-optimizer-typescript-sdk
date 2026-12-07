import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the utilization metric. The following utilization metrics are available: Cpu - The
 * percentage of allocated EC2 compute units that are currently in use on the instance. This metric
 * identifies the processing power required to run an application on the instance. Depending on the
 * instance type, tools in your operating system can show a lower percentage than CloudWatch when
 * the instance is not allocated a full processor core. Units: Percent Memory - The percentage of
 * memory that is currently in use on the instance. This metric identifies the amount of memory
 * required to run an applicati
 */
export const Name = {
  Cpu: "Cpu",
  Memory: "Memory",
  EbsReadOpsPerSecond: "EBS_READ_OPS_PER_SECOND",
  EbsWriteOpsPerSecond: "EBS_WRITE_OPS_PER_SECOND",
  EbsReadBytesPerSecond: "EBS_READ_BYTES_PER_SECOND",
  EbsWriteBytesPerSecond: "EBS_WRITE_BYTES_PER_SECOND",
  DiskReadOpsPerSecond: "DISK_READ_OPS_PER_SECOND",
  DiskWriteOpsPerSecond: "DISK_WRITE_OPS_PER_SECOND",
  DiskReadBytesPerSecond: "DISK_READ_BYTES_PER_SECOND",
  DiskWriteBytesPerSecond: "DISK_WRITE_BYTES_PER_SECOND",
  NetworkInBytesPerSecond: "NETWORK_IN_BYTES_PER_SECOND",
  NetworkOutBytesPerSecond: "NETWORK_OUT_BYTES_PER_SECOND",
  NetworkPacketsInPerSecond: "NETWORK_PACKETS_IN_PER_SECOND",
  NetworkPacketsOutPerSecond: "NETWORK_PACKETS_OUT_PER_SECOND",
  GpuPercentage: "GPU_PERCENTAGE",
  GpuMemoryPercentage: "GPU_MEMORY_PERCENTAGE",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
