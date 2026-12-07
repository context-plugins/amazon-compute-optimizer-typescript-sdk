import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRecommendationSummaries = {
  ComputeOptimizerServiceGetRecommendationSummaries: "ComputeOptimizerService.GetRecommendationSummaries",
} as const;
export type XAmzTargetGetRecommendationSummaries =
  | (typeof XAmzTargetGetRecommendationSummaries)[keyof typeof XAmzTargetGetRecommendationSummaries]
  | (string & {});

export const xAmzTargetGetRecommendationSummariesSchema: EnumSchema<XAmzTargetGetRecommendationSummaries> =
  s.enumOf<XAmzTargetGetRecommendationSummaries>(XAmzTargetGetRecommendationSummaries);
