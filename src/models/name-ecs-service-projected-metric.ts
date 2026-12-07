import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the projected metric. The following metrics are available: Cpu — The percentage of
 * allocated compute units that are currently in use on the service tasks. Memory — The percentage
 * of memory that's currently in use on the service tasks.
 */
export const NameEcsServiceProjectedMetric = {
  Cpu: "Cpu",
  Memory: "Memory",
} as const;
export type NameEcsServiceProjectedMetric =
  | (typeof NameEcsServiceProjectedMetric)[keyof typeof NameEcsServiceProjectedMetric]
  | (string & {});

export const nameEcsServiceProjectedMetricSchema: EnumSchema<NameEcsServiceProjectedMetric> =
  s.enumOf<NameEcsServiceProjectedMetric>(NameEcsServiceProjectedMetric);
