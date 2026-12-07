import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportEbsVolumeRecommendationsRequest = {
  AccountId: "AccountId",
  VolumeArn: "VolumeArn",
  Finding: "Finding",
  UtilizationMetricsVolumeReadOpsPerSecondMaximum: "UtilizationMetricsVolumeReadOpsPerSecondMaximum",
  UtilizationMetricsVolumeWriteOpsPerSecondMaximum: "UtilizationMetricsVolumeWriteOpsPerSecondMaximum",
  UtilizationMetricsVolumeReadBytesPerSecondMaximum: "UtilizationMetricsVolumeReadBytesPerSecondMaximum",
  UtilizationMetricsVolumeWriteBytesPerSecondMaximum: "UtilizationMetricsVolumeWriteBytesPerSecondMaximum",
  UtilizationMetricsVolumeIopsExceededMaximum: "UtilizationMetricsVolumeIOPSExceededMaximum",
  UtilizationMetricsVolumeThroughputExceededMaximum: "UtilizationMetricsVolumeThroughputExceededMaximum",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  CurrentConfigurationVolumeType: "CurrentConfigurationVolumeType",
  CurrentConfigurationVolumeBaselineIops: "CurrentConfigurationVolumeBaselineIOPS",
  CurrentConfigurationVolumeBaselineThroughput: "CurrentConfigurationVolumeBaselineThroughput",
  CurrentConfigurationVolumeBurstIops: "CurrentConfigurationVolumeBurstIOPS",
  CurrentConfigurationVolumeBurstThroughput: "CurrentConfigurationVolumeBurstThroughput",
  CurrentConfigurationVolumeSize: "CurrentConfigurationVolumeSize",
  CurrentMonthlyPrice: "CurrentMonthlyPrice",
  RecommendationOptionsConfigurationVolumeType: "RecommendationOptionsConfigurationVolumeType",
  RecommendationOptionsConfigurationVolumeBaselineIops:
    "RecommendationOptionsConfigurationVolumeBaselineIOPS",
  RecommendationOptionsConfigurationVolumeBaselineThroughput:
    "RecommendationOptionsConfigurationVolumeBaselineThroughput",
  RecommendationOptionsConfigurationVolumeBurstIops: "RecommendationOptionsConfigurationVolumeBurstIOPS",
  RecommendationOptionsConfigurationVolumeBurstThroughput:
    "RecommendationOptionsConfigurationVolumeBurstThroughput",
  RecommendationOptionsConfigurationVolumeSize: "RecommendationOptionsConfigurationVolumeSize",
  RecommendationOptionsMonthlyPrice: "RecommendationOptionsMonthlyPrice",
  RecommendationOptionsPerformanceRisk: "RecommendationOptionsPerformanceRisk",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  CurrentPerformanceRisk: "CurrentPerformanceRisk",
  RecommendationOptionsSavingsOpportunityPercentage: "RecommendationOptionsSavingsOpportunityPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrency:
    "RecommendationOptionsEstimatedMonthlySavingsCurrency",
  RecommendationOptionsEstimatedMonthlySavingsValue: "RecommendationOptionsEstimatedMonthlySavingsValue",
  Tags: "Tags",
  RootVolume: "RootVolume",
  CurrentConfigurationRootVolume: "CurrentConfigurationRootVolume",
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
export type FieldsToExportExportEbsVolumeRecommendationsRequest =
  | (typeof FieldsToExportExportEbsVolumeRecommendationsRequest)[keyof typeof FieldsToExportExportEbsVolumeRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportEbsVolumeRecommendationsRequestSchema: EnumSchema<FieldsToExportExportEbsVolumeRecommendationsRequest> =
  s.enumOf<FieldsToExportExportEbsVolumeRecommendationsRequest>(
    FieldsToExportExportEbsVolumeRecommendationsRequest,
  );
