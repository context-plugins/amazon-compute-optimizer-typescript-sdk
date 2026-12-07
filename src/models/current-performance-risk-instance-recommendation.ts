import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The risk of the current instance not meeting the performance needs of its workloads. The higher
 * the risk, the more likely the current instance cannot meet the performance requirements of its
 * workload.
 */
export const CurrentPerformanceRiskInstanceRecommendation = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentPerformanceRiskInstanceRecommendation =
  | (typeof CurrentPerformanceRiskInstanceRecommendation)[keyof typeof CurrentPerformanceRiskInstanceRecommendation]
  | (string & {});

export const currentPerformanceRiskInstanceRecommendationSchema: EnumSchema<CurrentPerformanceRiskInstanceRecommendation> =
  s.enumOf<CurrentPerformanceRiskInstanceRecommendation>(CurrentPerformanceRiskInstanceRecommendation);
