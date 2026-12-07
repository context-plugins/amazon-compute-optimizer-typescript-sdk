import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the enhanced infrastructure metrics recommendation preference. When the
 * recommendations page is refreshed, a status of Active confirms that the preference is applied to
 * the recommendations, and a status of Inactive confirms that the preference isn't yet applied to
 * recommendations. For more information, see Enhanced infrastructure metrics in the Compute
 * Optimizer User Guide.
 */
export const EnhancedInfrastructureMetricsRecommendationPreferencesDetail = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type EnhancedInfrastructureMetricsRecommendationPreferencesDetail =
  | (typeof EnhancedInfrastructureMetricsRecommendationPreferencesDetail)[keyof typeof EnhancedInfrastructureMetricsRecommendationPreferencesDetail]
  | (string & {});

export const enhancedInfrastructureMetricsRecommendationPreferencesDetailSchema: EnumSchema<EnhancedInfrastructureMetricsRecommendationPreferencesDetail> =
  s.enumOf<EnhancedInfrastructureMetricsRecommendationPreferencesDetail>(
    EnhancedInfrastructureMetricsRecommendationPreferencesDetail,
  );
