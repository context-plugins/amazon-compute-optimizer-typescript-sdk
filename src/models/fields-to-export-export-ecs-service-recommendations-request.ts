import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportEcsServiceRecommendationsRequest = {
  AccountId: "AccountId",
  ServiceArn: "ServiceArn",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  LaunchType: "LaunchType",
  CurrentPerformanceRisk: "CurrentPerformanceRisk",
  CurrentServiceConfigurationMemory: "CurrentServiceConfigurationMemory",
  CurrentServiceConfigurationCpu: "CurrentServiceConfigurationCpu",
  CurrentServiceConfigurationTaskDefinitionArn: "CurrentServiceConfigurationTaskDefinitionArn",
  CurrentServiceConfigurationAutoScalingConfiguration: "CurrentServiceConfigurationAutoScalingConfiguration",
  CurrentServiceContainerConfigurations: "CurrentServiceContainerConfigurations",
  UtilizationMetricsCpuMaximum: "UtilizationMetricsCpuMaximum",
  UtilizationMetricsMemoryMaximum: "UtilizationMetricsMemoryMaximum",
  Finding: "Finding",
  FindingReasonCodes: "FindingReasonCodes",
  RecommendationOptionsMemory: "RecommendationOptionsMemory",
  RecommendationOptionsCpu: "RecommendationOptionsCpu",
  RecommendationOptionsSavingsOpportunityPercentage: "RecommendationOptionsSavingsOpportunityPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrency:
    "RecommendationOptionsEstimatedMonthlySavingsCurrency",
  RecommendationOptionsEstimatedMonthlySavingsValue: "RecommendationOptionsEstimatedMonthlySavingsValue",
  RecommendationOptionsContainerRecommendations: "RecommendationOptionsContainerRecommendations",
  RecommendationOptionsProjectedUtilizationMetricsCpuMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
  RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
  Tags: "Tags",
  EffectiveRecommendationPreferencesSavingsEstimationMode:
    "EffectiveRecommendationPreferencesSavingsEstimationMode",
  RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
  EffectiveRecommendationPreferencesLookBackPeriod: "EffectiveRecommendationPreferencesLookBackPeriod",
} as const;
export type FieldsToExportExportEcsServiceRecommendationsRequest =
  | (typeof FieldsToExportExportEcsServiceRecommendationsRequest)[keyof typeof FieldsToExportExportEcsServiceRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportEcsServiceRecommendationsRequestSchema: EnumSchema<FieldsToExportExportEcsServiceRecommendationsRequest> =
  s.enumOf<FieldsToExportExportEcsServiceRecommendationsRequest>(
    FieldsToExportExportEcsServiceRecommendationsRequest,
  );
