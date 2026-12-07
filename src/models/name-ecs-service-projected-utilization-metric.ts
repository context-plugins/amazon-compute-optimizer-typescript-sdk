import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the projected utilization metric. The following utilization metrics are available:
 * Cpu — The percentage of allocated compute units that are currently in use on the service tasks.
 * Memory — The percentage of memory that's currently in use on the service tasks.
 */
export const NameEcsServiceProjectedUtilizationMetric = {
  Cpu: "Cpu",
  Memory: "Memory",
} as const;
export type NameEcsServiceProjectedUtilizationMetric =
  | (typeof NameEcsServiceProjectedUtilizationMetric)[keyof typeof NameEcsServiceProjectedUtilizationMetric]
  | (string & {});

export const nameEcsServiceProjectedUtilizationMetricSchema: EnumSchema<NameEcsServiceProjectedUtilizationMetric> =
  s.enumOf<NameEcsServiceProjectedUtilizationMetric>(NameEcsServiceProjectedUtilizationMetric);
