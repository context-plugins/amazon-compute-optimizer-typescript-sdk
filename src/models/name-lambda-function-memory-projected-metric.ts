import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the projected utilization metric. */
export const NameLambdaFunctionMemoryProjectedMetric = {
  Duration: "Duration",
} as const;
export type NameLambdaFunctionMemoryProjectedMetric =
  | (typeof NameLambdaFunctionMemoryProjectedMetric)[keyof typeof NameLambdaFunctionMemoryProjectedMetric]
  | (string & {});

export const nameLambdaFunctionMemoryProjectedMetricSchema: EnumSchema<NameLambdaFunctionMemoryProjectedMetric> =
  s.enumOf<NameLambdaFunctionMemoryProjectedMetric>(NameLambdaFunctionMemoryProjectedMetric);
