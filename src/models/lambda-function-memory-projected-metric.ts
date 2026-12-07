import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameLambdaFunctionMemoryProjectedMetricSchema,
  type NameLambdaFunctionMemoryProjectedMetric,
} from "./name-lambda-function-memory-projected-metric.js";
import {
  statisticLambdaFunctionMemoryProjectedMetricSchema,
  type StatisticLambdaFunctionMemoryProjectedMetric,
} from "./statistic-lambda-function-memory-projected-metric.js";

export type LambdaFunctionMemoryProjectedMetric = {
  /** The name of the projected utilization metric. */
  name?: NameLambdaFunctionMemoryProjectedMetric;
  /** The statistic of the projected utilization metric. */
  statistic?: StatisticLambdaFunctionMemoryProjectedMetric;
  /** The values of the projected utilization metrics. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionMemoryProjectedMetricSchema: Schema<LambdaFunctionMemoryProjectedMetric> =
  s.object<LambdaFunctionMemoryProjectedMetric>(
    {
      name: s.optional(s.lazy(() => nameLambdaFunctionMemoryProjectedMetricSchema)),
      statistic: s.optional(s.lazy(() => statisticLambdaFunctionMemoryProjectedMetricSchema)),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
