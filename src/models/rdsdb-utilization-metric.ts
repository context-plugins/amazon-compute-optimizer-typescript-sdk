import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameRdsdbUtilizationMetricSchema,
  type NameRdsdbUtilizationMetric,
} from "./name-rdsdb-utilization-metric.js";
import {
  statisticRdsdbUtilizationMetricSchema,
  type StatisticRdsdbUtilizationMetric,
} from "./statistic-rdsdb-utilization-metric.js";

export type RdsdbUtilizationMetric = {
  /** The name of the utilization metric. */
  name?: NameRdsdbUtilizationMetric;
  /**
   * The statistic of the utilization metric. The Compute Optimizer API, Command Line Interface
   * (CLI), and SDKs return utilization metrics using only the Maximum statistic, which is the
   * highest value observed during the specified period. The Compute Optimizer console displays
   * graphs for some utilization metrics using the Average statistic, which is the value of Sum /
   * SampleCount during the specified period. For more information, see Viewing resource
   * recommendations in the Compute Optimizer User Guide. You can also get averaged utilization
   * metric data for your resources using Amazon CloudWatch. For
   */
  statistic?: StatisticRdsdbUtilizationMetric;
  /** The value of the utilization metric. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsdbUtilizationMetricSchema: Schema<RdsdbUtilizationMetric> = s.object<RdsdbUtilizationMetric>(
  {
    name: s.optional(s.lazy(() => nameRdsdbUtilizationMetricSchema)),
    statistic: s.optional(s.lazy(() => statisticRdsdbUtilizationMetricSchema)),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
