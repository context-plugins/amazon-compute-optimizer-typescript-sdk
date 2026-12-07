import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the utilization metric. The following utilization metrics are available:
 * VolumeReadOpsPerSecond - The completed read operations per second from the volume in a specified
 * period of time. Unit: Count VolumeWriteOpsPerSecond - The completed write operations per second
 * to the volume in a specified period of time. Unit: Count VolumeReadBytesPerSecond - The bytes
 * read per second from the volume in a specified period of time. Unit: Bytes
 * VolumeWriteBytesPerSecond - The bytes written to the volume in a specified period of time. Unit:
 * Bytes VolumeIOPSExceeded - Indicates whether the volume'
 */
export const NameEbsUtilizationMetric = {
  VolumeReadOpsPerSecond: "VolumeReadOpsPerSecond",
  VolumeWriteOpsPerSecond: "VolumeWriteOpsPerSecond",
  VolumeReadBytesPerSecond: "VolumeReadBytesPerSecond",
  VolumeWriteBytesPerSecond: "VolumeWriteBytesPerSecond",
  VolumeIopsExceeded: "VolumeIOPSExceeded",
  VolumeThroughputExceeded: "VolumeThroughputExceeded",
} as const;
export type NameEbsUtilizationMetric =
  | (typeof NameEbsUtilizationMetric)[keyof typeof NameEbsUtilizationMetric]
  | (string & {});

export const nameEbsUtilizationMetricSchema: EnumSchema<NameEbsUtilizationMetric> =
  s.enumOf<NameEbsUtilizationMetric>(NameEbsUtilizationMetric);
