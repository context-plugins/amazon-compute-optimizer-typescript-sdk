import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportRdsDatabaseRecommendationsRequest = {
  ResourceArn: "ResourceArn",
  AccountId: "AccountId",
  Engine: "Engine",
  EngineVersion: "EngineVersion",
  Idle: "Idle",
  MultiAzdbInstance: "MultiAZDBInstance",
  ClusterWriter: "ClusterWriter",
  CurrentDbInstanceClass: "CurrentDBInstanceClass",
  CurrentStorageConfigurationStorageType: "CurrentStorageConfigurationStorageType",
  CurrentStorageConfigurationAllocatedStorage: "CurrentStorageConfigurationAllocatedStorage",
  CurrentStorageConfigurationMaxAllocatedStorage: "CurrentStorageConfigurationMaxAllocatedStorage",
  CurrentStorageConfigurationIops: "CurrentStorageConfigurationIOPS",
  CurrentStorageConfigurationStorageThroughput: "CurrentStorageConfigurationStorageThroughput",
  CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation:
    "CurrentStorageEstimatedMonthlyVolumeIOPsCostVariation",
  CurrentInstanceOnDemandHourlyPrice: "CurrentInstanceOnDemandHourlyPrice",
  CurrentStorageOnDemandMonthlyPrice: "CurrentStorageOnDemandMonthlyPrice",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  CurrentStorageEstimatedClusterInstanceOnDemandMonthlyCost:
    "CurrentStorageEstimatedClusterInstanceOnDemandMonthlyCost",
  CurrentStorageEstimatedClusterStorageOnDemandMonthlyCost:
    "CurrentStorageEstimatedClusterStorageOnDemandMonthlyCost",
  CurrentStorageEstimatedClusterStorageIoOnDemandMonthlyCost:
    "CurrentStorageEstimatedClusterStorageIOOnDemandMonthlyCost",
  CurrentInstancePerformanceRisk: "CurrentInstancePerformanceRisk",
  UtilizationMetricsCpuMaximum: "UtilizationMetricsCpuMaximum",
  UtilizationMetricsMemoryMaximum: "UtilizationMetricsMemoryMaximum",
  UtilizationMetricsEbsVolumeStorageSpaceUtilizationMaximum:
    "UtilizationMetricsEBSVolumeStorageSpaceUtilizationMaximum",
  UtilizationMetricsNetworkReceiveThroughputMaximum: "UtilizationMetricsNetworkReceiveThroughputMaximum",
  UtilizationMetricsNetworkTransmitThroughputMaximum: "UtilizationMetricsNetworkTransmitThroughputMaximum",
  UtilizationMetricsEbsVolumeReadIopsMaximum: "UtilizationMetricsEBSVolumeReadIOPSMaximum",
  UtilizationMetricsEbsVolumeWriteIopsMaximum: "UtilizationMetricsEBSVolumeWriteIOPSMaximum",
  UtilizationMetricsEbsVolumeReadThroughputMaximum: "UtilizationMetricsEBSVolumeReadThroughputMaximum",
  UtilizationMetricsEbsVolumeWriteThroughputMaximum: "UtilizationMetricsEBSVolumeWriteThroughputMaximum",
  UtilizationMetricsDatabaseConnectionsMaximum: "UtilizationMetricsDatabaseConnectionsMaximum",
  UtilizationMetricsStorageNetworkReceiveThroughputMaximum:
    "UtilizationMetricsStorageNetworkReceiveThroughputMaximum",
  UtilizationMetricsStorageNetworkTransmitThroughputMaximum:
    "UtilizationMetricsStorageNetworkTransmitThroughputMaximum",
  UtilizationMetricsAuroraMemoryHealthStateMaximum: "UtilizationMetricsAuroraMemoryHealthStateMaximum",
  UtilizationMetricsAuroraMemoryNumDeclinedSqlTotalMaximum:
    "UtilizationMetricsAuroraMemoryNumDeclinedSqlTotalMaximum",
  UtilizationMetricsAuroraMemoryNumKillConnTotalMaximum:
    "UtilizationMetricsAuroraMemoryNumKillConnTotalMaximum",
  UtilizationMetricsAuroraMemoryNumKillQueryTotalMaximum:
    "UtilizationMetricsAuroraMemoryNumKillQueryTotalMaximum",
  UtilizationMetricsReadIopsEphemeralStorageMaximum: "UtilizationMetricsReadIOPSEphemeralStorageMaximum",
  UtilizationMetricsWriteIopsEphemeralStorageMaximum: "UtilizationMetricsWriteIOPSEphemeralStorageMaximum",
  UtilizationMetricsVolumeBytesUsedAverage: "UtilizationMetricsVolumeBytesUsedAverage",
  UtilizationMetricsVolumeReadIoPsAverage: "UtilizationMetricsVolumeReadIOPsAverage",
  UtilizationMetricsVolumeWriteIoPsAverage: "UtilizationMetricsVolumeWriteIOPsAverage",
  InstanceFinding: "InstanceFinding",
  InstanceFindingReasonCodes: "InstanceFindingReasonCodes",
  StorageFinding: "StorageFinding",
  StorageFindingReasonCodes: "StorageFindingReasonCodes",
  InstanceRecommendationOptionsDbInstanceClass: "InstanceRecommendationOptionsDBInstanceClass",
  InstanceRecommendationOptionsRank: "InstanceRecommendationOptionsRank",
  InstanceRecommendationOptionsPerformanceRisk: "InstanceRecommendationOptionsPerformanceRisk",
  InstanceRecommendationOptionsProjectedUtilizationMetricsCpuMaximum:
    "InstanceRecommendationOptionsProjectedUtilizationMetricsCpuMaximum",
  StorageRecommendationOptionsStorageType: "StorageRecommendationOptionsStorageType",
  StorageRecommendationOptionsAllocatedStorage: "StorageRecommendationOptionsAllocatedStorage",
  StorageRecommendationOptionsMaxAllocatedStorage: "StorageRecommendationOptionsMaxAllocatedStorage",
  StorageRecommendationOptionsIops: "StorageRecommendationOptionsIOPS",
  StorageRecommendationOptionsStorageThroughput: "StorageRecommendationOptionsStorageThroughput",
  StorageRecommendationOptionsRank: "StorageRecommendationOptionsRank",
  StorageRecommendationOptionsEstimatedMonthlyVolumeIoPsCostVariation:
    "StorageRecommendationOptionsEstimatedMonthlyVolumeIOPsCostVariation",
  InstanceRecommendationOptionsInstanceOnDemandHourlyPrice:
    "InstanceRecommendationOptionsInstanceOnDemandHourlyPrice",
  InstanceRecommendationOptionsSavingsOpportunityPercentage:
    "InstanceRecommendationOptionsSavingsOpportunityPercentage",
  InstanceRecommendationOptionsEstimatedMonthlySavingsCurrency:
    "InstanceRecommendationOptionsEstimatedMonthlySavingsCurrency",
  InstanceRecommendationOptionsEstimatedMonthlySavingsValue:
    "InstanceRecommendationOptionsEstimatedMonthlySavingsValue",
  InstanceRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "InstanceRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  InstanceRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "InstanceRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  InstanceRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "InstanceRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
  StorageRecommendationOptionsOnDemandMonthlyPrice: "StorageRecommendationOptionsOnDemandMonthlyPrice",
  StorageRecommendationOptionsEstimatedClusterInstanceOnDemandMonthlyCost:
    "StorageRecommendationOptionsEstimatedClusterInstanceOnDemandMonthlyCost",
  StorageRecommendationOptionsEstimatedClusterStorageOnDemandMonthlyCost:
    "StorageRecommendationOptionsEstimatedClusterStorageOnDemandMonthlyCost",
  StorageRecommendationOptionsEstimatedClusterStorageIoOnDemandMonthlyCost:
    "StorageRecommendationOptionsEstimatedClusterStorageIOOnDemandMonthlyCost",
  StorageRecommendationOptionsSavingsOpportunityPercentage:
    "StorageRecommendationOptionsSavingsOpportunityPercentage",
  StorageRecommendationOptionsEstimatedMonthlySavingsCurrency:
    "StorageRecommendationOptionsEstimatedMonthlySavingsCurrency",
  StorageRecommendationOptionsEstimatedMonthlySavingsValue:
    "StorageRecommendationOptionsEstimatedMonthlySavingsValue",
  StorageRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage:
    "StorageRecommendationOptionsSavingsOpportunityAfterDiscountsPercentage",
  StorageRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts:
    "StorageRecommendationOptionsEstimatedMonthlySavingsCurrencyAfterDiscounts",
  StorageRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts:
    "StorageRecommendationOptionsEstimatedMonthlySavingsValueAfterDiscounts",
  EffectiveRecommendationPreferencesCpuVendorArchitectures:
    "EffectiveRecommendationPreferencesCpuVendorArchitectures",
  EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics:
    "EffectiveRecommendationPreferencesEnhancedInfrastructureMetrics",
  EffectiveRecommendationPreferencesLookBackPeriod: "EffectiveRecommendationPreferencesLookBackPeriod",
  EffectiveRecommendationPreferencesSavingsEstimationMode:
    "EffectiveRecommendationPreferencesSavingsEstimationMode",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  Tags: "Tags",
  DbClusterIdentifier: "DBClusterIdentifier",
  PromotionTier: "PromotionTier",
} as const;
export type FieldsToExportExportRdsDatabaseRecommendationsRequest =
  | (typeof FieldsToExportExportRdsDatabaseRecommendationsRequest)[keyof typeof FieldsToExportExportRdsDatabaseRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportRdsDatabaseRecommendationsRequestSchema: EnumSchema<FieldsToExportExportRdsDatabaseRecommendationsRequest> =
  s.enumOf<FieldsToExportExportRdsDatabaseRecommendationsRequest>(
    FieldsToExportExportRdsDatabaseRecommendationsRequest,
  );
