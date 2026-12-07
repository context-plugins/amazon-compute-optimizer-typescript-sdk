import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecommendationPreferenceName = {
  EnhancedInfrastructureMetrics: "EnhancedInfrastructureMetrics",
  InferredWorkloadTypes: "InferredWorkloadTypes",
  ExternalMetricsPreference: "ExternalMetricsPreference",
  LookBackPeriodPreference: "LookBackPeriodPreference",
  PreferredResources: "PreferredResources",
  UtilizationPreferences: "UtilizationPreferences",
} as const;
export type RecommendationPreferenceName =
  | (typeof RecommendationPreferenceName)[keyof typeof RecommendationPreferenceName]
  | (string & {});

export const recommendationPreferenceNameSchema: EnumSchema<RecommendationPreferenceName> =
  s.enumOf<RecommendationPreferenceName>(RecommendationPreferenceName);
