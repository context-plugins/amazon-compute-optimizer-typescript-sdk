import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportEc2InstanceRecommendationsRequest = {
  AccountId: "AccountId",
  InstanceArn: "InstanceArn",
  InstanceName: "InstanceName",
  Finding: "Finding",
  FindingReasonCodes: "FindingReasonCodes",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  CurrentInstanceType: "CurrentInstanceType",
  UtilizationMetricsCpuMaximum: "UtilizationMetricsCpuMaximum",
  UtilizationMetricsMemoryMaximum: "UtilizationMetricsMemoryMaximum",
  UtilizationMetricsEbsReadOpsPerSecondMaximum: "UtilizationMetricsEbsReadOpsPerSecondMaximum",
  UtilizationMetricsEbsWriteOpsPerSecondMaximum: "UtilizationMetricsEbsWriteOpsPerSecondMaximum",
  UtilizationMetricsEbsReadBytesPerSecondMaximum: "UtilizationMetricsEbsReadBytesPerSecondMaximum",
  UtilizationMetricsEbsWriteBytesPerSecondMaximum: "UtilizationMetricsEbsWriteBytesPerSecondMaximum",
  UtilizationMetricsDiskReadOpsPerSecondMaximum: "UtilizationMetricsDiskReadOpsPerSecondMaximum",
  UtilizationMetricsDiskWriteOpsPerSecondMaximum: "UtilizationMetricsDiskWriteOpsPerSecondMaximum",
  UtilizationMetricsDiskReadBytesPerSecondMaximum: "UtilizationMetricsDiskReadBytesPerSecondMaximum",
  UtilizationMetricsDiskWriteBytesPerSecondMaximum: "UtilizationMetricsDiskWriteBytesPerSecondMaximum",
  UtilizationMetricsNetworkInBytesPerSecondMaximum: "UtilizationMetricsNetworkInBytesPerSecondMaximum",
  UtilizationMetricsNetworkOutBytesPerSecondMaximum: "UtilizationMetricsNetworkOutBytesPerSecondMaximum",
  UtilizationMetricsNetworkPacketsInPerSecondMaximum: "UtilizationMetricsNetworkPacketsInPerSecondMaximum",
  UtilizationMetricsNetworkPacketsOutPerSecondMaximum: "UtilizationMetricsNetworkPacketsOutPerSecondMaximum",
  CurrentOnDemandPrice: "CurrentOnDemandPrice",
  CurrentStandardOneYearNoUpfrontReservedPrice: "CurrentStandardOneYearNoUpfrontReservedPrice",
  CurrentStandardThreeYearNoUpfrontReservedPrice: "CurrentStandardThreeYearNoUpfrontReservedPrice",
  CurrentVCpus: "CurrentVCpus",
  CurrentMemory: "CurrentMemory",
  CurrentStorage: "CurrentStorage",
  CurrentNetwork: "CurrentNetwork",
  RecommendationOptionsInstanceType: "RecommendationOptionsInstanceType",
  RecommendationOptionsProjectedUtilizationMetricsCpuMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
  RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
  RecommendationOptionsPlatformDifferences: "RecommendationOptionsPlatformDifferences",
  RecommendationOptionsPerformanceRisk: "RecommendationOptionsPerformanceRisk",
  RecommendationOptionsVcpus: "RecommendationOptionsVcpus",
  RecommendationOptionsMemory: "RecommendationOptionsMemory",
  RecommendationOptionsStorage: "RecommendationOptionsStorage",
  RecommendationOptionsNetwork: "RecommendationOptionsNetwork",
  RecommendationOptionsOnDemandPrice: "RecommendationOptionsOnDemandPrice",
  RecommendationOptionsStandardOneYearNoUpfrontReservedPrice:
    "RecommendationOptionsStandardOneYearNoUpfrontReservedPrice",
  RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice:
    "RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice",
  RecommendationsSourcesRecommendationSourceArn: "RecommendationsSourcesRecommendationSourceArn",
  RecommendationsSourcesRecommendationSourceType: "RecommendationsSourcesRecommendationSourceType",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  CurrentPerformanceRisk: "CurrentPerformanceRisk",
  RecommendationOptionsSavingsOpportunityPercentage: "RecommendationOptionsSavingsOpportunityPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrency:
    "RecommendationOptionsEstimatedMonthlySavingsCurrency",
  RecommendationOptionsEstimatedMonthlySavingsValue: "RecommendationOptionsEstimatedMonthlySavingsValue",
  EffectiveRecommendationPreferencesCpuVendorArchitectures:
    "EffectiveRecommendationPreferencesCpuVendorArchitectures",
  EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics:
    "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
  EffectiveRecommendationPreferencesInferredWorkloadTypes:
    "EffectiveRecommendationPreferencesInferredWorkloadTypes",
  InferredWorkloadTypes: "InferredWorkloadTypes",
  RecommendationOptionsMigrationEffort: "RecommendationOptionsMigrationEffort",
  EffectiveRecommendationPreferencesExternalMetricsSource:
    "EffectiveRecommendationPreferencesExternalMetricsSource",
  Tags: "Tags",
  InstanceState: "InstanceState",
  ExternalMetricStatusCode: "ExternalMetricStatusCode",
  ExternalMetricStatusReason: "ExternalMetricStatusReason",
  CurrentInstanceGpuInfo: "CurrentInstanceGpuInfo",
  RecommendationOptionsInstanceGpuInfo: "RecommendationOptionsInstanceGpuInfo",
  UtilizationMetricsGpuPercentageMaximum: "UtilizationMetricsGpuPercentageMaximum",
  UtilizationMetricsGpuMemoryPercentageMaximum: "UtilizationMetricsGpuMemoryPercentageMaximum",
  RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
  RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
  Idle: "Idle",
  EffectiveRecommendationPreferencesPreferredResources:
    "EffectiveRecommendationPreferencesPreferredResources",
  EffectiveRecommendationPreferencesLookBackPeriod: "EffectiveRecommendationPreferencesLookBackPeriod",
  EffectiveRecommendationPreferencesUtilizationPreferences:
    "EffectiveRecommendationPreferencesUtilizationPreferences",
  EffectiveRecommendationPreferencesSavingsEstimationMode:
    "EffectiveRecommendationPreferencesSavingsEstimationMode",
  RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
} as const;
export type FieldsToExportExportEc2InstanceRecommendationsRequest =
  | (typeof FieldsToExportExportEc2InstanceRecommendationsRequest)[keyof typeof FieldsToExportExportEc2InstanceRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportEc2InstanceRecommendationsRequestSchema: EnumSchema<FieldsToExportExportEc2InstanceRecommendationsRequest> =
  s.enumOf<FieldsToExportExportEc2InstanceRecommendationsRequest>(
    FieldsToExportExportEc2InstanceRecommendationsRequest,
  );
