import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The risk of the current Amazon ECS service not meeting the performance needs of its workloads.
 * The higher the risk, the more likely the current service can't meet the performance requirements
 * of its workload.
 */
export const CurrentPerformanceRiskEcsServiceRecommendation = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentPerformanceRiskEcsServiceRecommendation =
  | (typeof CurrentPerformanceRiskEcsServiceRecommendation)[keyof typeof CurrentPerformanceRiskEcsServiceRecommendation]
  | (string & {});

export const currentPerformanceRiskEcsServiceRecommendationSchema: EnumSchema<CurrentPerformanceRiskEcsServiceRecommendation> =
  s.enumOf<CurrentPerformanceRiskEcsServiceRecommendation>(CurrentPerformanceRiskEcsServiceRecommendation);
