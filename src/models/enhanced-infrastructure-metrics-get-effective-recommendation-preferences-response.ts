import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the enhanced infrastructure metrics recommendation preference. Considers all
 * applicable preferences that you might have set at the resource, account, and organization level.
 * A status of Active confirms that the preference is applied in the latest recommendation refresh,
 * and a status of Inactive confirms that it's not yet applied to recommendations. To validate
 * whether the preference is applied to your last generated set of recommendations, review the
 * effectiveRecommendationPreferences value in the response of the
 * GetAutoScalingGroupRecommendations and GetEC2InstanceRecommendation
 */
export const EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse =
  | (typeof EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse)[keyof typeof EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse]
  | (string & {});

export const enhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponseSchema: EnumSchema<EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse> =
  s.enumOf<EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse>(
    EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse,
  );
