import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaSavingsEstimationModeSchema,
  type LambdaSavingsEstimationMode,
} from "./lambda-savings-estimation-mode.js";

export type LambdaEffectiveRecommendationPreferences = {
  savingsEstimationMode?: LambdaSavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaEffectiveRecommendationPreferencesSchema: Schema<LambdaEffectiveRecommendationPreferences> =
  s.object<LambdaEffectiveRecommendationPreferences>(
    {
      savingsEstimationMode: s.optional(s.lazy(() => lambdaSavingsEstimationModeSchema)),
    },
    { additionalProperties: s.json() },
  );
