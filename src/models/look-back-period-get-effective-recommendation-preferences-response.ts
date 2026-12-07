import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The number of days the utilization metrics of the Amazon Web Services resource are analyzed. To
 * validate that the preference is applied to your last generated set of recommendations, review the
 * effectiveRecommendationPreferences value in the response of the
 * GetAutoScalingGroupRecommendations, GetEC2InstanceRecommendations, GetEBSVolumeRecommendations,
 * GetECSServiceRecommendations, or GetRDSDatabaseRecommendations actions.
 */
export const LookBackPeriodGetEffectiveRecommendationPreferencesResponse = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodGetEffectiveRecommendationPreferencesResponse =
  | (typeof LookBackPeriodGetEffectiveRecommendationPreferencesResponse)[keyof typeof LookBackPeriodGetEffectiveRecommendationPreferencesResponse]
  | (string & {});

export const lookBackPeriodGetEffectiveRecommendationPreferencesResponseSchema: EnumSchema<LookBackPeriodGetEffectiveRecommendationPreferencesResponse> =
  s.enumOf<LookBackPeriodGetEffectiveRecommendationPreferencesResponse>(
    LookBackPeriodGetEffectiveRecommendationPreferencesResponse,
  );
