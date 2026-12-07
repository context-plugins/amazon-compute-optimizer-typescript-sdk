import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the savings estimation mode preference to create or update. Specify the
 * AfterDiscounts status to activate the preference, or specify BeforeDiscounts to deactivate the
 * preference. Only the account manager or delegated administrator of your organization can activate
 * this preference. For more information, see Savings estimation mode in the Compute Optimizer User
 * Guide.
 */
export const SavingsEstimationModePutRecommendationPreferencesRequest = {
  AfterDiscounts: "AfterDiscounts",
  BeforeDiscounts: "BeforeDiscounts",
} as const;
export type SavingsEstimationModePutRecommendationPreferencesRequest =
  | (typeof SavingsEstimationModePutRecommendationPreferencesRequest)[keyof typeof SavingsEstimationModePutRecommendationPreferencesRequest]
  | (string & {});

export const savingsEstimationModePutRecommendationPreferencesRequestSchema: EnumSchema<SavingsEstimationModePutRecommendationPreferencesRequest> =
  s.enumOf<SavingsEstimationModePutRecommendationPreferencesRequest>(
    SavingsEstimationModePutRecommendationPreferencesRequest,
  );
