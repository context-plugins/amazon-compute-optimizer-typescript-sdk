import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The statistic of the projected utilization metric. The Compute Optimizer API, Command Line
 * Interface (CLI), and SDKs return utilization metrics using only the Maximum statistic, which is
 * the highest value observed during the specified period. The Compute Optimizer console displays
 * graphs for some utilization metrics using the Average statistic, which is the value of Sum /
 * SampleCount during the specified period. For more information, see Viewing resource
 * recommendations in the Compute Optimizer User Guide. You can also get averaged utilization metric
 * data for your resources using Amazon CloudW
 */
export const StatisticEcsServiceProjectedUtilizationMetric = {
  Maximum: "Maximum",
  Average: "Average",
} as const;
export type StatisticEcsServiceProjectedUtilizationMetric =
  | (typeof StatisticEcsServiceProjectedUtilizationMetric)[keyof typeof StatisticEcsServiceProjectedUtilizationMetric]
  | (string & {});

export const statisticEcsServiceProjectedUtilizationMetricSchema: EnumSchema<StatisticEcsServiceProjectedUtilizationMetric> =
  s.enumOf<StatisticEcsServiceProjectedUtilizationMetric>(StatisticEcsServiceProjectedUtilizationMetric);
