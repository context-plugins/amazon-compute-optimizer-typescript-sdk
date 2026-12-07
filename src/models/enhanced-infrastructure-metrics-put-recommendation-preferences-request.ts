import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the enhanced infrastructure metrics recommendation preference to create or update.
 * Specify the Active status to activate the preference, or specify Inactive to deactivate the
 * preference. For more information, see Enhanced infrastructure metrics in the Compute Optimizer
 * User Guide.
 */
export const EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest =
  | (typeof EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest)[keyof typeof EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest]
  | (string & {});

export const enhancedInfrastructureMetricsPutRecommendationPreferencesRequestSchema: EnumSchema<EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest> =
  s.enumOf<EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest>(
    EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest,
  );
