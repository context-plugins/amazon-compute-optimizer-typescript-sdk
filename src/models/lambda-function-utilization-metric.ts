import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameLambdaFunctionUtilizationMetricSchema,
  type NameLambdaFunctionUtilizationMetric,
} from "./name-lambda-function-utilization-metric.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type LambdaFunctionUtilizationMetric = {
  /**
   * The name of the utilization metric. The following utilization metrics are available: Duration -
   * The amount of time that your function code spends processing an event. Memory - The amount of
   * memory used per invocation.
   */
  name?: NameLambdaFunctionUtilizationMetric;
  /**
   * The statistic of the utilization metric. The Compute Optimizer API, Command Line Interface
   * (CLI), and SDKs return utilization metrics using only the Maximum statistic, which is the
   * highest value observed during the specified period. The Compute Optimizer console displays
   * graphs for some utilization metrics using the Average statistic, which is the value of Sum /
   * SampleCount during the specified period. For more information, see Viewing resource
   * recommendations in the Compute Optimizer User Guide. You can also get averaged utilization
   * metric data for your resources using Amazon CloudWatch. For
   */
  statistic?: Statistic;
  /** The value of the utilization metric. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionUtilizationMetricSchema: Schema<LambdaFunctionUtilizationMetric> =
  s.object<LambdaFunctionUtilizationMetric>(
    {
      name: s.optional(s.lazy(() => nameLambdaFunctionUtilizationMetricSchema)),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
