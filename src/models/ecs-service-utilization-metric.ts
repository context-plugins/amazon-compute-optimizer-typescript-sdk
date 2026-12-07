import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEcsServiceUtilizationMetricSchema,
  type NameEcsServiceUtilizationMetric,
} from "./name-ecs-service-utilization-metric.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type EcsServiceUtilizationMetric = {
  /**
   * The name of the utilization metric. The following utilization metrics are available: Cpu — The
   * amount of CPU capacity that's used in the service. Memory — The amount of memory that's used in
   * the service.
   */
  name?: NameEcsServiceUtilizationMetric;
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

export const ecsServiceUtilizationMetricSchema: Schema<EcsServiceUtilizationMetric> =
  s.object<EcsServiceUtilizationMetric>(
    {
      name: s.optional(s.lazy(() => nameEcsServiceUtilizationMetricSchema)),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
