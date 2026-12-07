import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The risk of the current EBS volume not meeting the performance needs of its workloads. The higher
 * the risk, the more likely the current EBS volume doesn't have sufficient capacity.
 */
export const CurrentPerformanceRiskVolumeRecommendation = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentPerformanceRiskVolumeRecommendation =
  | (typeof CurrentPerformanceRiskVolumeRecommendation)[keyof typeof CurrentPerformanceRiskVolumeRecommendation]
  | (string & {});

export const currentPerformanceRiskVolumeRecommendationSchema: EnumSchema<CurrentPerformanceRiskVolumeRecommendation> =
  s.enumOf<CurrentPerformanceRiskVolumeRecommendation>(CurrentPerformanceRiskVolumeRecommendation);
