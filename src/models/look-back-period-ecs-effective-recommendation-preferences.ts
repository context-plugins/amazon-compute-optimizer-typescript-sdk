import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of days the Amazon ECS service utilization metrics were analyzed. */
export const LookBackPeriodEcsEffectiveRecommendationPreferences = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodEcsEffectiveRecommendationPreferences =
  | (typeof LookBackPeriodEcsEffectiveRecommendationPreferences)[keyof typeof LookBackPeriodEcsEffectiveRecommendationPreferences]
  | (string & {});

export const lookBackPeriodEcsEffectiveRecommendationPreferencesSchema: EnumSchema<LookBackPeriodEcsEffectiveRecommendationPreferences> =
  s.enumOf<LookBackPeriodEcsEffectiveRecommendationPreferences>(
    LookBackPeriodEcsEffectiveRecommendationPreferences,
  );
