import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRecommendationPreferences = {
  ComputeOptimizerServicePutRecommendationPreferences: "ComputeOptimizerService.PutRecommendationPreferences",
} as const;
export type XAmzTargetPutRecommendationPreferences =
  | (typeof XAmzTargetPutRecommendationPreferences)[keyof typeof XAmzTargetPutRecommendationPreferences]
  | (string & {});

export const xAmzTargetPutRecommendationPreferencesSchema: EnumSchema<XAmzTargetPutRecommendationPreferences> =
  s.enumOf<XAmzTargetPutRecommendationPreferences>(XAmzTargetPutRecommendationPreferences);
