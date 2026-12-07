import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExport = {
  AccountId: "AccountId",
  AutoScalingGroupArn: "AutoScalingGroupArn",
  AutoScalingGroupName: "AutoScalingGroupName",
  Finding: "Finding",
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
  LookbackPeriodInDays: "LookbackPeriodInDays",
  CurrentConfigurationInstanceType: "CurrentConfigurationInstanceType",
  CurrentConfigurationDesiredCapacity: "CurrentConfigurationDesiredCapacity",
  CurrentConfigurationMinSize: "CurrentConfigurationMinSize",
  CurrentConfigurationMaxSize: "CurrentConfigurationMaxSize",
  CurrentConfigurationAllocationStrategy: "CurrentConfigurationAllocationStrategy",
  CurrentConfigurationMixedInstanceTypes: "CurrentConfigurationMixedInstanceTypes",
  CurrentConfigurationType: "CurrentConfigurationType",
  CurrentOnDemandPrice: "CurrentOnDemandPrice",
  CurrentStandardOneYearNoUpfrontReservedPrice: "CurrentStandardOneYearNoUpfrontReservedPrice",
  CurrentStandardThreeYearNoUpfrontReservedPrice: "CurrentStandardThreeYearNoUpfrontReservedPrice",
  CurrentVCpus: "CurrentVCpus",
  CurrentMemory: "CurrentMemory",
  CurrentStorage: "CurrentStorage",
  CurrentNetwork: "CurrentNetwork",
  RecommendationOptionsConfigurationInstanceType: "RecommendationOptionsConfigurationInstanceType",
  RecommendationOptionsConfigurationDesiredCapacity: "RecommendationOptionsConfigurationDesiredCapacity",
  RecommendationOptionsConfigurationMinSize: "RecommendationOptionsConfigurationMinSize",
  RecommendationOptionsConfigurationMaxSize: "RecommendationOptionsConfigurationMaxSize",
  RecommendationOptionsConfigurationEstimatedInstanceHourReductionPercentage:
    "RecommendationOptionsConfigurationEstimatedInstanceHourReductionPercentage",
  RecommendationOptionsConfigurationAllocationStrategy:
    "RecommendationOptionsConfigurationAllocationStrategy",
  RecommendationOptionsConfigurationMixedInstanceTypes:
    "RecommendationOptionsConfigurationMixedInstanceTypes",
  RecommendationOptionsConfigurationType: "RecommendationOptionsConfigurationType",
  RecommendationOptionsProjectedUtilizationMetricsCpuMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
  RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsMemoryMaximum",
  RecommendationOptionsPerformanceRisk: "RecommendationOptionsPerformanceRisk",
  RecommendationOptionsOnDemandPrice: "RecommendationOptionsOnDemandPrice",
  RecommendationOptionsStandardOneYearNoUpfrontReservedPrice:
    "RecommendationOptionsStandardOneYearNoUpfrontReservedPrice",
  RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice:
    "RecommendationOptionsStandardThreeYearNoUpfrontReservedPrice",
  RecommendationOptionsVcpus: "RecommendationOptionsVcpus",
  RecommendationOptionsMemory: "RecommendationOptionsMemory",
  RecommendationOptionsStorage: "RecommendationOptionsStorage",
  RecommendationOptionsNetwork: "RecommendationOptionsNetwork",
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
  EffectiveRecommendationPreferencesPreferredResources:
    "EffectiveRecommendationPreferencesPreferredResources",
  EffectiveRecommendationPreferencesLookBackPeriod: "EffectiveRecommendationPreferencesLookBackPeriod",
  InferredWorkloadTypes: "InferredWorkloadTypes",
  RecommendationOptionsMigrationEffort: "RecommendationOptionsMigrationEffort",
  CurrentInstanceGpuInfo: "CurrentInstanceGpuInfo",
  RecommendationOptionsInstanceGpuInfo: "RecommendationOptionsInstanceGpuInfo",
  UtilizationMetricsGpuPercentageMaximum: "UtilizationMetricsGpuPercentageMaximum",
  UtilizationMetricsGpuMemoryPercentageMaximum: "UtilizationMetricsGpuMemoryPercentageMaximum",
  RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsGpuPercentageMaximum",
  RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum:
    "RecommendationOptionsProjectedUtilizationMetricsGpuMemoryPercentageMaximum",
  EffectiveRecommendationPreferencesSavingsEstimationMode:
    "EffectiveRecommendationPreferencesSavingsEstimationMode",
  RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "RecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "RecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
} as const;
export type FieldsToExport = (typeof FieldsToExport)[keyof typeof FieldsToExport] | (string & {});

export const fieldsToExportSchema: EnumSchema<FieldsToExport> = s.enumOf<FieldsToExport>(FieldsToExport);
