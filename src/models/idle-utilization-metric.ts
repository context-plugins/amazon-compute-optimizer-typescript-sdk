import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idleDimensionSchema, type IdleDimension } from "./idle-dimension.js";
import {
  nameIdleUtilizationMetricSchema,
  type NameIdleUtilizationMetric,
} from "./name-idle-utilization-metric.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type IdleUtilizationMetric = {
  /** The name of the utilization metric. */
  name?: NameIdleUtilizationMetric;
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
  /** The dimensions of the utilization metric. */
  dimensions?: IdleDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleUtilizationMetricSchema: Schema<IdleUtilizationMetric> = s.object<IdleUtilizationMetric>(
  {
    name: s.optional(s.lazy(() => nameIdleUtilizationMetricSchema)),
    statistic: s.optional(s.lazy(() => statisticSchema)),
    value: s.optional(s.float64()),
    dimensions: s.optional(s.array(s.lazy(() => idleDimensionSchema))),
  },
  { additionalProperties: s.json() },
);
