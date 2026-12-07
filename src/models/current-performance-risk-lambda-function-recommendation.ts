import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The risk of the current Lambda function not meeting the performance needs of its workloads. The
 * higher the risk, the more likely the current Lambda function requires more memory.
 */
export const CurrentPerformanceRiskLambdaFunctionRecommendation = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentPerformanceRiskLambdaFunctionRecommendation =
  | (typeof CurrentPerformanceRiskLambdaFunctionRecommendation)[keyof typeof CurrentPerformanceRiskLambdaFunctionRecommendation]
  | (string & {});

export const currentPerformanceRiskLambdaFunctionRecommendationSchema: EnumSchema<CurrentPerformanceRiskLambdaFunctionRecommendation> =
  s.enumOf<CurrentPerformanceRiskLambdaFunctionRecommendation>(
    CurrentPerformanceRiskLambdaFunctionRecommendation,
  );
