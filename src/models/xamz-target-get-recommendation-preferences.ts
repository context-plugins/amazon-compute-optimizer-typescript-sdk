import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRecommendationPreferences = {
  ComputeOptimizerServiceGetRecommendationPreferences: "ComputeOptimizerService.GetRecommendationPreferences",
} as const;
export type XAmzTargetGetRecommendationPreferences =
  | (typeof XAmzTargetGetRecommendationPreferences)[keyof typeof XAmzTargetGetRecommendationPreferences]
  | (string & {});

export const xAmzTargetGetRecommendationPreferencesSchema: EnumSchema<XAmzTargetGetRecommendationPreferences> =
  s.enumOf<XAmzTargetGetRecommendationPreferences>(XAmzTargetGetRecommendationPreferences);
