import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportAwsComputeOptimizerOperationsApi = {
  AccountId: "AccountId",
  ResourceArn: "ResourceArn",
  ResourceId: "ResourceId",
  ResourceType: "ResourceType",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  SavingsOpportunity: "SavingsOpportunity",
  SavingsOpportunityAfterDiscount: "SavingsOpportunityAfterDiscount",
  UtilizationMetricsCpuMaximum: "UtilizationMetricsCpuMaximum",
  UtilizationMetricsMemoryMaximum: "UtilizationMetricsMemoryMaximum",
  UtilizationMetricsNetworkOutBytesPerSecondMaximum: "UtilizationMetricsNetworkOutBytesPerSecondMaximum",
  UtilizationMetricsNetworkInBytesPerSecondMaximum: "UtilizationMetricsNetworkInBytesPerSecondMaximum",
  UtilizationMetricsDatabaseConnectionsMaximum: "UtilizationMetricsDatabaseConnectionsMaximum",
  UtilizationMetricsEbsVolumeReadIopsMaximum: "UtilizationMetricsEBSVolumeReadIOPSMaximum",
  UtilizationMetricsEbsVolumeWriteIopsMaximum: "UtilizationMetricsEBSVolumeWriteIOPSMaximum",
  UtilizationMetricsVolumeReadOpsPerSecondMaximum: "UtilizationMetricsVolumeReadOpsPerSecondMaximum",
  UtilizationMetricsVolumeWriteOpsPerSecondMaximum: "UtilizationMetricsVolumeWriteOpsPerSecondMaximum",
  UtilizationMetricsActiveConnectionCountMaximum: "UtilizationMetricsActiveConnectionCountMaximum",
  UtilizationMetricsPacketsInFromSourceMaximum: "UtilizationMetricsPacketsInFromSourceMaximum",
  UtilizationMetricsPacketsInFromDestinationMaximum: "UtilizationMetricsPacketsInFromDestinationMaximum",
  UtilizationMetricsConsumedReadCapacityUnitsSum: "UtilizationMetricsConsumedReadCapacityUnitsSum",
  UtilizationMetricsConsumedWriteCapacityUnitsSum: "UtilizationMetricsConsumedWriteCapacityUnitsSum",
  UtilizationMetricsNewConnectionsSum: "UtilizationMetricsNewConnectionsSum",
  UtilizationMetricsEngineCpuUtilizationMaximum: "UtilizationMetricsEngineCPUUtilizationMaximum",
  UtilizationMetricsCacheHitsSum: "UtilizationMetricsCacheHitsSum",
  UtilizationMetricsCacheMissesSum: "UtilizationMetricsCacheMissesSum",
  UtilizationMetricsKeyspaceHitsSum: "UtilizationMetricsKeyspaceHitsSum",
  UtilizationMetricsKeyspaceMissesSum: "UtilizationMetricsKeyspaceMissesSum",
  UtilizationMetricsIsIdleMinimum: "UtilizationMetricsIsIdleMinimum",
  UtilizationMetricsUserConnectedSum: "UtilizationMetricsUserConnectedSum",
  UtilizationMetricsInvocationsSum: "UtilizationMetricsInvocationsSum",
  UtilizationMetricsGetTypeCmdsSum: "UtilizationMetricsGetTypeCmdsSum",
  UtilizationMetricsSetTypeCmdsSum: "UtilizationMetricsSetTypeCmdsSum",
  UtilizationMetricsElastiCacheProcessingUnitsSum: "UtilizationMetricsElastiCacheProcessingUnitsSum",
  UtilizationMetricsCurrConnectionsSum: "UtilizationMetricsCurrConnectionsSum",
  UtilizationMetricsDatabaseConnectionsSum: "UtilizationMetricsDatabaseConnectionsSum",
  Finding: "Finding",
  FindingDescription: "FindingDescription",
  Tags: "Tags",
} as const;
export type FieldsToExportAwsComputeOptimizerOperationsApi =
  | (typeof FieldsToExportAwsComputeOptimizerOperationsApi)[keyof typeof FieldsToExportAwsComputeOptimizerOperationsApi]
  | (string & {});

export const fieldsToExportAwsComputeOptimizerOperationsApiSchema: EnumSchema<FieldsToExportAwsComputeOptimizerOperationsApi> =
  s.enumOf<FieldsToExportAwsComputeOptimizerOperationsApi>(FieldsToExportAwsComputeOptimizerOperationsApi);
