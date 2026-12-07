import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The preference to control the number of days the utilization metrics of the Amazon Web Services
 * resource are analyzed. If the preference isn’t set, this object is null.
 */
export const LookBackPeriodRecommendationPreferencesDetail = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodRecommendationPreferencesDetail =
  | (typeof LookBackPeriodRecommendationPreferencesDetail)[keyof typeof LookBackPeriodRecommendationPreferencesDetail]
  | (string & {});

export const lookBackPeriodRecommendationPreferencesDetailSchema: EnumSchema<LookBackPeriodRecommendationPreferencesDetail> =
  s.enumOf<LookBackPeriodRecommendationPreferencesDetail>(LookBackPeriodRecommendationPreferencesDetail);
