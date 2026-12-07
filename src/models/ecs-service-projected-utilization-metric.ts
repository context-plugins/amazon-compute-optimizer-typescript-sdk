import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEcsServiceProjectedUtilizationMetricSchema,
  type NameEcsServiceProjectedUtilizationMetric,
} from "./name-ecs-service-projected-utilization-metric.js";
import {
  statisticEcsServiceProjectedUtilizationMetricSchema,
  type StatisticEcsServiceProjectedUtilizationMetric,
} from "./statistic-ecs-service-projected-utilization-metric.js";

export type EcsServiceProjectedUtilizationMetric = {
  /**
   * The name of the projected utilization metric. The following utilization metrics are available:
   * Cpu — The percentage of allocated compute units that are currently in use on the service tasks.
   * Memory — The percentage of memory that's currently in use on the service tasks.
   */
  name?: NameEcsServiceProjectedUtilizationMetric;
  /**
   * The statistic of the projected utilization metric. The Compute Optimizer API, Command Line
   * Interface (CLI), and SDKs return utilization metrics using only the Maximum statistic, which is
   * the highest value observed during the specified period. The Compute Optimizer console displays
   * graphs for some utilization metrics using the Average statistic, which is the value of Sum /
   * SampleCount during the specified period. For more information, see Viewing resource
   * recommendations in the Compute Optimizer User Guide. You can also get averaged utilization
   * metric data for your resources using Amazon CloudW
   */
  statistic?: StatisticEcsServiceProjectedUtilizationMetric;
  /** The lower bound values for the projected utilization metrics. */
  lowerBoundValue?: number;
  /** The upper bound values for the projected utilization metrics. */
  upperBoundValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceProjectedUtilizationMetricSchema: Schema<EcsServiceProjectedUtilizationMetric> =
  s.object<EcsServiceProjectedUtilizationMetric>(
    {
      name: s.optional(s.lazy(() => nameEcsServiceProjectedUtilizationMetricSchema)),
      statistic: s.optional(s.lazy(() => statisticEcsServiceProjectedUtilizationMetricSchema)),
      lowerBoundValue: s.optional(s.float64()),
      upperBoundValue: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
