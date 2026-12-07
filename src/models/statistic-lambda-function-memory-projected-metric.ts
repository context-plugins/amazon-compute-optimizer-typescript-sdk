import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic of the projected utilization metric. */
export const StatisticLambdaFunctionMemoryProjectedMetric = {
  LowerBound: "LowerBound",
  UpperBound: "UpperBound",
  Expected: "Expected",
} as const;
export type StatisticLambdaFunctionMemoryProjectedMetric =
  | (typeof StatisticLambdaFunctionMemoryProjectedMetric)[keyof typeof StatisticLambdaFunctionMemoryProjectedMetric]
  | (string & {});

export const statisticLambdaFunctionMemoryProjectedMetricSchema: EnumSchema<StatisticLambdaFunctionMemoryProjectedMetric> =
  s.enumOf<StatisticLambdaFunctionMemoryProjectedMetric>(StatisticLambdaFunctionMemoryProjectedMetric);
