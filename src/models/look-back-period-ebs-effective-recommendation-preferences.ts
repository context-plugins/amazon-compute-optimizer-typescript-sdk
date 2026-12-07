import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of days for which utilization metrics were analyzed for the volume. */
export const LookBackPeriodEbsEffectiveRecommendationPreferences = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodEbsEffectiveRecommendationPreferences =
  | (typeof LookBackPeriodEbsEffectiveRecommendationPreferences)[keyof typeof LookBackPeriodEbsEffectiveRecommendationPreferences]
  | (string & {});

export const lookBackPeriodEbsEffectiveRecommendationPreferencesSchema: EnumSchema<LookBackPeriodEbsEffectiveRecommendationPreferences> =
  s.enumOf<LookBackPeriodEbsEffectiveRecommendationPreferences>(
    LookBackPeriodEbsEffectiveRecommendationPreferences,
  );
