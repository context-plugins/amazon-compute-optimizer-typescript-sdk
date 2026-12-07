import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the inferred workload types recommendation preference. When the recommendations
 * page is refreshed, a status of Active confirms that the preference is applied to the
 * recommendations, and a status of Inactive confirms that the preference isn't yet applied to
 * recommendations.
 */
export const InferredWorkloadTypesRecommendationPreferencesDetail = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type InferredWorkloadTypesRecommendationPreferencesDetail =
  | (typeof InferredWorkloadTypesRecommendationPreferencesDetail)[keyof typeof InferredWorkloadTypesRecommendationPreferencesDetail]
  | (string & {});

export const inferredWorkloadTypesRecommendationPreferencesDetailSchema: EnumSchema<InferredWorkloadTypesRecommendationPreferencesDetail> =
  s.enumOf<InferredWorkloadTypesRecommendationPreferencesDetail>(
    InferredWorkloadTypesRecommendationPreferencesDetail,
  );
