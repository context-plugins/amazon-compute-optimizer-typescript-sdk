import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the resource utilization metric name to customize. */
export const MetricName = {
  CpuUtilization: "CpuUtilization",
  MemoryUtilization: "MemoryUtilization",
} as const;
export type MetricName = (typeof MetricName)[keyof typeof MetricName] | (string & {});

export const metricNameSchema: EnumSchema<MetricName> = s.enumOf<MetricName>(MetricName);
