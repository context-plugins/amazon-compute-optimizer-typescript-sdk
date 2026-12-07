import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type UtilizationMetric = {
  /**
   * The name of the utilization metric. The following utilization metrics are available: Cpu - The
   * percentage of allocated EC2 compute units that are currently in use on the instance. This
   * metric identifies the processing power required to run an application on the instance.
   * Depending on the instance type, tools in your operating system can show a lower percentage than
   * CloudWatch when the instance is not allocated a full processor core. Units: Percent Memory -
   * The percentage of memory that is currently in use on the instance. This metric identifies the
   * amount of memory required to run an applicati
   */
  name?: Name;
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

export const utilizationMetricSchema: Schema<UtilizationMetric> = s.object<UtilizationMetric>(
  {
    name: s.optional(s.lazy(() => nameSchema)),
    statistic: s.optional(s.lazy(() => statisticSchema)),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
