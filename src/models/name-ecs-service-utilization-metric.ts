import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the utilization metric. The following utilization metrics are available: Cpu — The
 * amount of CPU capacity that's used in the service. Memory — The amount of memory that's used in
 * the service.
 */
export const NameEcsServiceUtilizationMetric = {
  Cpu: "Cpu",
  Memory: "Memory",
} as const;
export type NameEcsServiceUtilizationMetric =
  | (typeof NameEcsServiceUtilizationMetric)[keyof typeof NameEcsServiceUtilizationMetric]
  | (string & {});

export const nameEcsServiceUtilizationMetricSchema: EnumSchema<NameEcsServiceUtilizationMetric> =
  s.enumOf<NameEcsServiceUtilizationMetric>(NameEcsServiceUtilizationMetric);
