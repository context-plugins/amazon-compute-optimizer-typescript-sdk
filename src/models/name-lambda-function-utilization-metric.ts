import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the utilization metric. The following utilization metrics are available: Duration -
 * The amount of time that your function code spends processing an event. Memory - The amount of
 * memory used per invocation.
 */
export const NameLambdaFunctionUtilizationMetric = {
  Duration: "Duration",
  Memory: "Memory",
} as const;
export type NameLambdaFunctionUtilizationMetric =
  | (typeof NameLambdaFunctionUtilizationMetric)[keyof typeof NameLambdaFunctionUtilizationMetric]
  | (string & {});

export const nameLambdaFunctionUtilizationMetricSchema: EnumSchema<NameLambdaFunctionUtilizationMetric> =
  s.enumOf<NameLambdaFunctionUtilizationMetric>(NameLambdaFunctionUtilizationMetric);
