import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEffectiveRecommendationPreferences = {
  ComputeOptimizerServiceGetEffectiveRecommendationPreferences:
    "ComputeOptimizerService.GetEffectiveRecommendationPreferences",
} as const;
export type XAmzTargetGetEffectiveRecommendationPreferences =
  | (typeof XAmzTargetGetEffectiveRecommendationPreferences)[keyof typeof XAmzTargetGetEffectiveRecommendationPreferences]
  | (string & {});

export const xAmzTargetGetEffectiveRecommendationPreferencesSchema: EnumSchema<XAmzTargetGetEffectiveRecommendationPreferences> =
  s.enumOf<XAmzTargetGetEffectiveRecommendationPreferences>(XAmzTargetGetEffectiveRecommendationPreferences);
