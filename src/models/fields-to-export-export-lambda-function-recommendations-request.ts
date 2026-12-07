import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportLambdaFunctionRecommendationsRequest = {
  AccountId: "AccountId",
  FunctionArn: "FunctionArn",
  FunctionVersion: "FunctionVersion",
  Finding: "Finding",
  FindingReasonCodes: "FindingReasonCodes",
  NumberOfInvocations: "NumberOfInvocations",
  UtilizationMetricsDurationMaximum: "UtilizationMetricsDurationMaximum",
  UtilizationMetricsDurationAverage: "UtilizationMetricsDurationAverage",
  UtilizationMetricsMemoryMaximum: "UtilizationMetricsMemoryMaximum",
  UtilizationMetricsMemoryAverage: "UtilizationMetricsMemoryAverage",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  CurrentConfigurationMemorySize: "CurrentConfigurationMemorySize",
  CurrentConfigurationTimeout: "CurrentConfigurationTimeout",
  CurrentCostTotal: "CurrentCostTotal",
  CurrentCostAverage: "CurrentCostAverage",
  RecommendationOptionsConfigurationMemorySize: "RecommendationOptionsConfigurationMemorySize",
  RecommendationOptionsCostLow: "RecommendationOptionsCostLow",
  RecommendationOptionsCostHigh: "RecommendationOptionsCostHigh",
  RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound:
    "RecommendationOptionsProjectedUtilizationMetricsDurationLowerBound",
  RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound:
    "RecommendationOptionsProjectedUtilizationMetricsDurationUpperBound",
  RecommendationOptionsProjectedUtilizationMetricsDurationExpected:
    "RecommendationOptionsProjectedUtilizationMetricsDurationExpected",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  CurrentPerformanceRisk: "CurrentPerformanceRisk",
  RecommendationOptionsSavingsOpportunityPercentage: "RecommendationOptionsSavingsOpportunityPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrency:
    "RecommendationOptionsEstimatedMonthlySavingsCurrency",
  RecommendationOptionsEstimatedMonthlySavingsValue: "RecommendationOptionsEstimatedMonthlySavingsValue",
  Tags: "Tags",
  EffectiveRecommendationPreferencesSavingsEstimationMode:
    "EffectiveRecommendationPreferencesSavingsEstimationMode",
  RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
} as const;
export type FieldsToExportExportLambdaFunctionRecommendationsRequest =
  | (typeof FieldsToExportExportLambdaFunctionRecommendationsRequest)[keyof typeof FieldsToExportExportLambdaFunctionRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportLambdaFunctionRecommendationsRequestSchema: EnumSchema<FieldsToExportExportLambdaFunctionRecommendationsRequest> =
  s.enumOf<FieldsToExportExportLambdaFunctionRecommendationsRequest>(
    FieldsToExportExportLambdaFunctionRecommendationsRequest,
  );
