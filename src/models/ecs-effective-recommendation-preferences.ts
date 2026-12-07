import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsSavingsEstimationModeSchema,
  type EcsSavingsEstimationMode,
} from "./ecs-savings-estimation-mode.js";
import {
  lookBackPeriodEcsEffectiveRecommendationPreferencesSchema,
  type LookBackPeriodEcsEffectiveRecommendationPreferences,
} from "./look-back-period-ecs-effective-recommendation-preferences.js";

export type EcsEffectiveRecommendationPreferences = {
  savingsEstimationMode?: EcsSavingsEstimationMode;
  /** The number of days the Amazon ECS service utilization metrics were analyzed. */
  lookBackPeriod?: LookBackPeriodEcsEffectiveRecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsEffectiveRecommendationPreferencesSchema: Schema<EcsEffectiveRecommendationPreferences> =
  s.object<EcsEffectiveRecommendationPreferences>(
    {
      savingsEstimationMode: s.optional(s.lazy(() => ecsSavingsEstimationModeSchema)),
      lookBackPeriod: s.optional(s.lazy(() => lookBackPeriodEcsEffectiveRecommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
