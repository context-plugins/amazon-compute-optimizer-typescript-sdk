import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification of the function. Findings for functions include: Optimized — The
 * function is correctly provisioned to run your workload based on its current configuration and its
 * utilization history. This finding classification does not include finding reason codes.
 * NotOptimized — The function is performing at a higher level (over-provisioned) or at a lower
 * level (under-provisioned) than required for your workload because its current configuration is
 * not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and
 * under-provisioned resources might lead to p
 */
export const FindingLambdaFunctionRecommendation = {
  Optimized: "Optimized",
  NotOptimized: "NotOptimized",
  Unavailable: "Unavailable",
} as const;
export type FindingLambdaFunctionRecommendation =
  | (typeof FindingLambdaFunctionRecommendation)[keyof typeof FindingLambdaFunctionRecommendation]
  | (string & {});

export const findingLambdaFunctionRecommendationSchema: EnumSchema<FindingLambdaFunctionRecommendation> =
  s.enumOf<FindingLambdaFunctionRecommendation>(FindingLambdaFunctionRecommendation);
