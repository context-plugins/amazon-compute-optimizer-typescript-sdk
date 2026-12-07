import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ebsSavingsEstimationModeSchema,
  type EbsSavingsEstimationMode,
} from "./ebs-savings-estimation-mode.js";
import {
  lookBackPeriodEbsEffectiveRecommendationPreferencesSchema,
  type LookBackPeriodEbsEffectiveRecommendationPreferences,
} from "./look-back-period-ebs-effective-recommendation-preferences.js";

export type EbsEffectiveRecommendationPreferences = {
  savingsEstimationMode?: EbsSavingsEstimationMode;
  /** The number of days for which utilization metrics were analyzed for the volume. */
  lookBackPeriod?: LookBackPeriodEbsEffectiveRecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsEffectiveRecommendationPreferencesSchema: Schema<EbsEffectiveRecommendationPreferences> =
  s.object<EbsEffectiveRecommendationPreferences>(
    {
      savingsEstimationMode: s.optional(s.lazy(() => ebsSavingsEstimationModeSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodEbsEffectiveRecommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
