export { AmazonComputeOptimizerClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Account } from "./resources/account.js";
export { AutomationEventApi } from "./resources/automation-event-api.js";
export { AutomationRuleApi } from "./resources/automation-rule-api.js";
export { AwsComputeOptimizer } from "./resources/aws-compute-optimizer.js";
export { Operations } from "./resources/operations.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export {
  accountEnrollmentStatusSchema,
  type AccountEnrollmentStatus,
} from "./models/account-enrollment-status.js";
export { accountInfoSchema, type AccountInfo } from "./models/account-info.js";
export {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./models/aco-automation-estimated-monthly-savings.js";
export { acoAutomationFilterSchema, type AcoAutomationFilter } from "./models/aco-automation-filter.js";
export { acoAutomationTagSchema, type AcoAutomationTag } from "./models/aco-automation-tag.js";
export {
  acoAutomationThrottlingExceptionSchema,
  type AcoAutomationThrottlingException,
} from "./models/aco-automation-throttling-exception.js";
export {
  acoAutomationThrottlingExceptionErrorSchema,
  type AcoAutomationThrottlingExceptionError,
} from "./models/aco-automation-throttling-exception-error.js";
export { AllocationStrategy, allocationStrategySchema } from "./models/allocation-strategy.js";
export {
  associateAccountsRequestSchema,
  type AssociateAccountsRequest,
} from "./models/associate-accounts-request.js";
export {
  associateAccountsResponseSchema,
  type AssociateAccountsResponse,
} from "./models/associate-accounts-response.js";
export {
  AutoScalingConfiguration,
  autoScalingConfigurationSchema,
} from "./models/auto-scaling-configuration.js";
export {
  autoScalingGroupConfigurationSchema,
  type AutoScalingGroupConfiguration,
} from "./models/auto-scaling-group-configuration.js";
export {
  autoScalingGroupEstimatedMonthlySavingsSchema,
  type AutoScalingGroupEstimatedMonthlySavings,
} from "./models/auto-scaling-group-estimated-monthly-savings.js";
export {
  autoScalingGroupRecommendationSchema,
  type AutoScalingGroupRecommendation,
} from "./models/auto-scaling-group-recommendation.js";
export {
  autoScalingGroupRecommendationOptionSchema,
  type AutoScalingGroupRecommendationOption,
} from "./models/auto-scaling-group-recommendation-option.js";
export {
  autoScalingGroupSavingsOpportunityAfterDiscountsSchema,
  type AutoScalingGroupSavingsOpportunityAfterDiscounts,
} from "./models/auto-scaling-group-savings-opportunity-after-discounts.js";
export { automationEventSchema, type AutomationEvent } from "./models/automation-event.js";
export { automationEventFilterSchema, type AutomationEventFilter } from "./models/automation-event-filter.js";
export { automationEventStepSchema, type AutomationEventStep } from "./models/automation-event-step.js";
export {
  automationEventSummarySchema,
  type AutomationEventSummary,
} from "./models/automation-event-summary.js";
export { automationRuleSchema, type AutomationRule } from "./models/automation-rule.js";
export { Comparison, comparisonSchema } from "./models/comparison.js";
export {
  containerConfigurationSchema,
  type ContainerConfiguration,
} from "./models/container-configuration.js";
export {
  containerRecommendationSchema,
  type ContainerRecommendation,
} from "./models/container-recommendation.js";
export { CpuVendorArchitecture, cpuVendorArchitectureSchema } from "./models/cpu-vendor-architecture.js";
export {
  createAutomationRuleRequestSchema,
  type CreateAutomationRuleRequest,
} from "./models/create-automation-rule-request.js";
export {
  createAutomationRuleResponseSchema,
  type CreateAutomationRuleResponse,
} from "./models/create-automation-rule-response.js";
export { criteriaSchema, type Criteria } from "./models/criteria.js";
export { Currency, currencySchema } from "./models/currency.js";
export {
  CurrentInstancePerformanceRisk,
  currentInstancePerformanceRiskSchema,
} from "./models/current-instance-performance-risk.js";
export { CurrentPerformanceRisk, currentPerformanceRiskSchema } from "./models/current-performance-risk.js";
export {
  currentPerformanceRiskRatingsSchema,
  type CurrentPerformanceRiskRatings,
} from "./models/current-performance-risk-ratings.js";
export {
  CurrentPerformanceRiskEcsServiceRecommendation,
  currentPerformanceRiskEcsServiceRecommendationSchema,
} from "./models/current-performance-risk-ecs-service-recommendation.js";
export {
  CurrentPerformanceRiskInstanceRecommendation,
  currentPerformanceRiskInstanceRecommendationSchema,
} from "./models/current-performance-risk-instance-recommendation.js";
export {
  CurrentPerformanceRiskLambdaFunctionRecommendation,
  currentPerformanceRiskLambdaFunctionRecommendationSchema,
} from "./models/current-performance-risk-lambda-function-recommendation.js";
export {
  CurrentPerformanceRiskVolumeRecommendation,
  currentPerformanceRiskVolumeRecommendationSchema,
} from "./models/current-performance-risk-volume-recommendation.js";
export {
  CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation,
  currentStorageEstimatedMonthlyVolumeIoPsCostVariationSchema,
} from "./models/current-storage-estimated-monthly-volume-io-ps-cost-variation.js";
export {
  customizableMetricParametersSchema,
  type CustomizableMetricParameters,
} from "./models/customizable-metric-parameters.js";
export {
  dbStorageConfigurationSchema,
  type DbStorageConfiguration,
} from "./models/db-storage-configuration.js";
export {
  deleteAutomationRuleRequestSchema,
  type DeleteAutomationRuleRequest,
} from "./models/delete-automation-rule-request.js";
export {
  deleteRecommendationPreferencesRequestSchema,
  type DeleteRecommendationPreferencesRequest,
} from "./models/delete-recommendation-preferences-request.js";
export {
  describeRecommendationExportJobsRequestSchema,
  type DescribeRecommendationExportJobsRequest,
} from "./models/describe-recommendation-export-jobs-request.js";
export {
  describeRecommendationExportJobsResponseSchema,
  type DescribeRecommendationExportJobsResponse,
} from "./models/describe-recommendation-export-jobs-response.js";
export { Dimension, dimensionSchema } from "./models/dimension.js";
export {
  disassociateAccountsRequestSchema,
  type DisassociateAccountsRequest,
} from "./models/disassociate-accounts-request.js";
export {
  disassociateAccountsResponseSchema,
  type DisassociateAccountsResponse,
} from "./models/disassociate-accounts-response.js";
export {
  doubleCriteriaConditionSchema,
  type DoubleCriteriaCondition,
} from "./models/double-criteria-condition.js";
export {
  ebsEffectiveRecommendationPreferencesSchema,
  type EbsEffectiveRecommendationPreferences,
} from "./models/ebs-effective-recommendation-preferences.js";
export {
  ebsEstimatedMonthlySavingsSchema,
  type EbsEstimatedMonthlySavings,
} from "./models/ebs-estimated-monthly-savings.js";
export { ebsFilterSchema, type EbsFilter } from "./models/ebs-filter.js";
export {
  ebsSavingsEstimationModeSchema,
  type EbsSavingsEstimationMode,
} from "./models/ebs-savings-estimation-mode.js";
export {
  ebsSavingsOpportunityAfterDiscountsSchema,
  type EbsSavingsOpportunityAfterDiscounts,
} from "./models/ebs-savings-opportunity-after-discounts.js";
export { ebsUtilizationMetricSchema, type EbsUtilizationMetric } from "./models/ebs-utilization-metric.js";
export {
  ecsEffectiveRecommendationPreferencesSchema,
  type EcsEffectiveRecommendationPreferences,
} from "./models/ecs-effective-recommendation-preferences.js";
export {
  ecsEstimatedMonthlySavingsSchema,
  type EcsEstimatedMonthlySavings,
} from "./models/ecs-estimated-monthly-savings.js";
export {
  ecsSavingsEstimationModeSchema,
  type EcsSavingsEstimationMode,
} from "./models/ecs-savings-estimation-mode.js";
export {
  ecsSavingsOpportunityAfterDiscountsSchema,
  type EcsSavingsOpportunityAfterDiscounts,
} from "./models/ecs-savings-opportunity-after-discounts.js";
export {
  ecsServiceProjectedMetricSchema,
  type EcsServiceProjectedMetric,
} from "./models/ecs-service-projected-metric.js";
export {
  ecsServiceProjectedUtilizationMetricSchema,
  type EcsServiceProjectedUtilizationMetric,
} from "./models/ecs-service-projected-utilization-metric.js";
export {
  ecsServiceRecommendationSchema,
  type EcsServiceRecommendation,
} from "./models/ecs-service-recommendation.js";
export {
  ecsServiceRecommendationFilterSchema,
  type EcsServiceRecommendationFilter,
} from "./models/ecs-service-recommendation-filter.js";
export {
  ecsServiceRecommendationOptionSchema,
  type EcsServiceRecommendationOption,
} from "./models/ecs-service-recommendation-option.js";
export {
  ecsServiceRecommendedOptionProjectedMetricSchema,
  type EcsServiceRecommendedOptionProjectedMetric,
} from "./models/ecs-service-recommended-option-projected-metric.js";
export {
  ecsServiceUtilizationMetricSchema,
  type EcsServiceUtilizationMetric,
} from "./models/ecs-service-utilization-metric.js";
export { ebsVolumeSchema, type EbsVolume } from "./models/ebs-volume.js";
export {
  ebsVolumeConfigurationSchema,
  type EbsVolumeConfiguration,
} from "./models/ebs-volume-configuration.js";
export {
  effectivePreferredResourceSchema,
  type EffectivePreferredResource,
} from "./models/effective-preferred-resource.js";
export {
  effectiveRecommendationPreferencesSchema,
  type EffectiveRecommendationPreferences,
} from "./models/effective-recommendation-preferences.js";
export {
  EnhancedInfrastructureMetrics,
  enhancedInfrastructureMetricsSchema,
} from "./models/enhanced-infrastructure-metrics.js";
export {
  EnhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponse,
  enhancedInfrastructureMetricsGetEffectiveRecommendationPreferencesResponseSchema,
} from "./models/enhanced-infrastructure-metrics-get-effective-recommendation-preferences-response.js";
export {
  EnhancedInfrastructureMetricsPutRecommendationPreferencesRequest,
  enhancedInfrastructureMetricsPutRecommendationPreferencesRequestSchema,
} from "./models/enhanced-infrastructure-metrics-put-recommendation-preferences-request.js";
export {
  EnhancedInfrastructureMetricsRecommendationPreferencesDetail,
  enhancedInfrastructureMetricsRecommendationPreferencesDetailSchema,
} from "./models/enhanced-infrastructure-metrics-recommendation-preferences-detail.js";
export { enrollmentFilterSchema, type EnrollmentFilter } from "./models/enrollment-filter.js";
export {
  estimatedMonthlySavingsSchema,
  type EstimatedMonthlySavings,
} from "./models/estimated-monthly-savings.js";
export {
  EstimatedMonthlyVolumeIoPsCostVariation,
  estimatedMonthlyVolumeIoPsCostVariationSchema,
} from "./models/estimated-monthly-volume-io-ps-cost-variation.js";
export { EventStatus, eventStatusSchema } from "./models/event-status.js";
export {
  EventStatusAwsComputeOptimizerOperationsApi,
  eventStatusAwsComputeOptimizerOperationsApiSchema,
} from "./models/event-status-aws-compute-optimizer-operations-api.js";
export { EventType, eventTypeSchema } from "./models/event-type.js";
export {
  exportAutoScalingGroupRecommendationsRequestSchema,
  type ExportAutoScalingGroupRecommendationsRequest,
} from "./models/export-auto-scaling-group-recommendations-request.js";
export {
  exportAutoScalingGroupRecommendationsResponseSchema,
  type ExportAutoScalingGroupRecommendationsResponse,
} from "./models/export-auto-scaling-group-recommendations-response.js";
export { exportDestinationSchema, type ExportDestination } from "./models/export-destination.js";
export {
  exportEbsVolumeRecommendationsRequestSchema,
  type ExportEbsVolumeRecommendationsRequest,
} from "./models/export-ebs-volume-recommendations-request.js";
export {
  exportEbsVolumeRecommendationsResponseSchema,
  type ExportEbsVolumeRecommendationsResponse,
} from "./models/export-ebs-volume-recommendations-response.js";
export {
  exportEc2InstanceRecommendationsRequestSchema,
  type ExportEc2InstanceRecommendationsRequest,
} from "./models/export-ec2-instance-recommendations-request.js";
export {
  exportEc2InstanceRecommendationsResponseSchema,
  type ExportEc2InstanceRecommendationsResponse,
} from "./models/export-ec2-instance-recommendations-response.js";
export {
  exportEcsServiceRecommendationsRequestSchema,
  type ExportEcsServiceRecommendationsRequest,
} from "./models/export-ecs-service-recommendations-request.js";
export {
  exportEcsServiceRecommendationsResponseSchema,
  type ExportEcsServiceRecommendationsResponse,
} from "./models/export-ecs-service-recommendations-response.js";
export {
  exportIdleRecommendationsRequestSchema,
  type ExportIdleRecommendationsRequest,
} from "./models/export-idle-recommendations-request.js";
export {
  exportIdleRecommendationsResponseSchema,
  type ExportIdleRecommendationsResponse,
} from "./models/export-idle-recommendations-response.js";
export {
  exportLambdaFunctionRecommendationsRequestSchema,
  type ExportLambdaFunctionRecommendationsRequest,
} from "./models/export-lambda-function-recommendations-request.js";
export {
  exportLambdaFunctionRecommendationsResponseSchema,
  type ExportLambdaFunctionRecommendationsResponse,
} from "./models/export-lambda-function-recommendations-response.js";
export {
  exportLicenseRecommendationsRequestSchema,
  type ExportLicenseRecommendationsRequest,
} from "./models/export-license-recommendations-request.js";
export {
  exportLicenseRecommendationsResponseSchema,
  type ExportLicenseRecommendationsResponse,
} from "./models/export-license-recommendations-response.js";
export {
  exportRdsDatabaseRecommendationsRequestSchema,
  type ExportRdsDatabaseRecommendationsRequest,
} from "./models/export-rds-database-recommendations-request.js";
export {
  exportRdsDatabaseRecommendationsResponseSchema,
  type ExportRdsDatabaseRecommendationsResponse,
} from "./models/export-rds-database-recommendations-response.js";
export { externalMetricStatusSchema, type ExternalMetricStatus } from "./models/external-metric-status.js";
export {
  externalMetricsPreferenceSchema,
  type ExternalMetricsPreference,
} from "./models/external-metrics-preference.js";
export { FieldsToExport, fieldsToExportSchema } from "./models/fields-to-export.js";
export {
  FieldsToExportAwsComputeOptimizerOperationsApi,
  fieldsToExportAwsComputeOptimizerOperationsApiSchema,
} from "./models/fields-to-export-aws-compute-optimizer-operations-api.js";
export {
  FieldsToExportExportEbsVolumeRecommendationsRequest,
  fieldsToExportExportEbsVolumeRecommendationsRequestSchema,
} from "./models/fields-to-export-export-ebs-volume-recommendations-request.js";
export {
  FieldsToExportExportEc2InstanceRecommendationsRequest,
  fieldsToExportExportEc2InstanceRecommendationsRequestSchema,
} from "./models/fields-to-export-export-ec2-instance-recommendations-request.js";
export {
  FieldsToExportExportEcsServiceRecommendationsRequest,
  fieldsToExportExportEcsServiceRecommendationsRequestSchema,
} from "./models/fields-to-export-export-ecs-service-recommendations-request.js";
export {
  FieldsToExportExportLambdaFunctionRecommendationsRequest,
  fieldsToExportExportLambdaFunctionRecommendationsRequestSchema,
} from "./models/fields-to-export-export-lambda-function-recommendations-request.js";
export {
  FieldsToExportExportLicenseRecommendationsRequest,
  fieldsToExportExportLicenseRecommendationsRequestSchema,
} from "./models/fields-to-export-export-license-recommendations-request.js";
export {
  FieldsToExportExportRdsDatabaseRecommendationsRequest,
  fieldsToExportExportRdsDatabaseRecommendationsRequestSchema,
} from "./models/fields-to-export-export-rds-database-recommendations-request.js";
export { FileFormat, fileFormatSchema } from "./models/file-format.js";
export {
  FileFormatExportEcsServiceRecommendationsRequest,
  fileFormatExportEcsServiceRecommendationsRequestSchema,
} from "./models/file-format-export-ecs-service-recommendations-request.js";
export {
  FileFormatExportLicenseRecommendationsRequest,
  fileFormatExportLicenseRecommendationsRequestSchema,
} from "./models/file-format-export-license-recommendations-request.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { Finding, findingSchema } from "./models/finding.js";
export { FindingReasonCode, findingReasonCodeSchema } from "./models/finding-reason-code.js";
export {
  FindingReasonCodeAwsComputeOptimizerOperationsApi,
  findingReasonCodeAwsComputeOptimizerOperationsApiSchema,
} from "./models/finding-reason-code-aws-compute-optimizer-operations-api.js";
export {
  FindingReasonCodeInstanceRecommendation,
  findingReasonCodeInstanceRecommendationSchema,
} from "./models/finding-reason-code-instance-recommendation.js";
export {
  FindingReasonCodeLambdaFunctionRecommendation,
  findingReasonCodeLambdaFunctionRecommendationSchema,
} from "./models/finding-reason-code-lambda-function-recommendation.js";
export {
  FindingAwsComputeOptimizerOperationsApi,
  findingAwsComputeOptimizerOperationsApiSchema,
} from "./models/finding-aws-compute-optimizer-operations-api.js";
export {
  FindingEcsServiceRecommendation,
  findingEcsServiceRecommendationSchema,
} from "./models/finding-ecs-service-recommendation.js";
export {
  FindingInstanceRecommendation,
  findingInstanceRecommendationSchema,
} from "./models/finding-instance-recommendation.js";
export {
  FindingLambdaFunctionRecommendation,
  findingLambdaFunctionRecommendationSchema,
} from "./models/finding-lambda-function-recommendation.js";
export {
  FindingLicenseRecommendation,
  findingLicenseRecommendationSchema,
} from "./models/finding-license-recommendation.js";
export {
  FindingVolumeRecommendation,
  findingVolumeRecommendationSchema,
} from "./models/finding-volume-recommendation.js";
export {
  getAutoScalingGroupRecommendationsRequestSchema,
  type GetAutoScalingGroupRecommendationsRequest,
} from "./models/get-auto-scaling-group-recommendations-request.js";
export {
  getAutoScalingGroupRecommendationsResponseSchema,
  type GetAutoScalingGroupRecommendationsResponse,
} from "./models/get-auto-scaling-group-recommendations-response.js";
export {
  getAutomationEventRequestSchema,
  type GetAutomationEventRequest,
} from "./models/get-automation-event-request.js";
export {
  getAutomationEventResponseSchema,
  type GetAutomationEventResponse,
} from "./models/get-automation-event-response.js";
export {
  getAutomationRuleRequestSchema,
  type GetAutomationRuleRequest,
} from "./models/get-automation-rule-request.js";
export {
  getAutomationRuleResponseSchema,
  type GetAutomationRuleResponse,
} from "./models/get-automation-rule-response.js";
export {
  getEbsVolumeRecommendationsRequestSchema,
  type GetEbsVolumeRecommendationsRequest,
} from "./models/get-ebs-volume-recommendations-request.js";
export {
  getEbsVolumeRecommendationsResponseSchema,
  type GetEbsVolumeRecommendationsResponse,
} from "./models/get-ebs-volume-recommendations-response.js";
export {
  getEc2InstanceRecommendationsRequestSchema,
  type GetEc2InstanceRecommendationsRequest,
} from "./models/get-ec2-instance-recommendations-request.js";
export {
  getEc2InstanceRecommendationsResponseSchema,
  type GetEc2InstanceRecommendationsResponse,
} from "./models/get-ec2-instance-recommendations-response.js";
export {
  getEc2RecommendationProjectedMetricsRequestSchema,
  type GetEc2RecommendationProjectedMetricsRequest,
} from "./models/get-ec2-recommendation-projected-metrics-request.js";
export {
  getEc2RecommendationProjectedMetricsResponseSchema,
  type GetEc2RecommendationProjectedMetricsResponse,
} from "./models/get-ec2-recommendation-projected-metrics-response.js";
export {
  getEcsServiceRecommendationProjectedMetricsRequestSchema,
  type GetEcsServiceRecommendationProjectedMetricsRequest,
} from "./models/get-ecs-service-recommendation-projected-metrics-request.js";
export {
  getEcsServiceRecommendationProjectedMetricsResponseSchema,
  type GetEcsServiceRecommendationProjectedMetricsResponse,
} from "./models/get-ecs-service-recommendation-projected-metrics-response.js";
export {
  getEcsServiceRecommendationsRequestSchema,
  type GetEcsServiceRecommendationsRequest,
} from "./models/get-ecs-service-recommendations-request.js";
export {
  getEcsServiceRecommendationsResponseSchema,
  type GetEcsServiceRecommendationsResponse,
} from "./models/get-ecs-service-recommendations-response.js";
export {
  getEffectiveRecommendationPreferencesRequestSchema,
  type GetEffectiveRecommendationPreferencesRequest,
} from "./models/get-effective-recommendation-preferences-request.js";
export {
  getEffectiveRecommendationPreferencesResponseSchema,
  type GetEffectiveRecommendationPreferencesResponse,
} from "./models/get-effective-recommendation-preferences-response.js";
export {
  getEnrollmentConfigurationResponseSchema,
  type GetEnrollmentConfigurationResponse,
} from "./models/get-enrollment-configuration-response.js";
export {
  getEnrollmentStatusResponseSchema,
  type GetEnrollmentStatusResponse,
} from "./models/get-enrollment-status-response.js";
export {
  getEnrollmentStatusesForOrganizationRequestSchema,
  type GetEnrollmentStatusesForOrganizationRequest,
} from "./models/get-enrollment-statuses-for-organization-request.js";
export {
  getEnrollmentStatusesForOrganizationResponseSchema,
  type GetEnrollmentStatusesForOrganizationResponse,
} from "./models/get-enrollment-statuses-for-organization-response.js";
export {
  getIdleRecommendationsRequestSchema,
  type GetIdleRecommendationsRequest,
} from "./models/get-idle-recommendations-request.js";
export {
  getIdleRecommendationsResponseSchema,
  type GetIdleRecommendationsResponse,
} from "./models/get-idle-recommendations-response.js";
export {
  getLambdaFunctionRecommendationsRequestSchema,
  type GetLambdaFunctionRecommendationsRequest,
} from "./models/get-lambda-function-recommendations-request.js";
export {
  getLambdaFunctionRecommendationsResponseSchema,
  type GetLambdaFunctionRecommendationsResponse,
} from "./models/get-lambda-function-recommendations-response.js";
export {
  getLicenseRecommendationsRequestSchema,
  type GetLicenseRecommendationsRequest,
} from "./models/get-license-recommendations-request.js";
export {
  getLicenseRecommendationsResponseSchema,
  type GetLicenseRecommendationsResponse,
} from "./models/get-license-recommendations-response.js";
export {
  getRdsDatabaseRecommendationProjectedMetricsRequestSchema,
  type GetRdsDatabaseRecommendationProjectedMetricsRequest,
} from "./models/get-rds-database-recommendation-projected-metrics-request.js";
export {
  getRdsDatabaseRecommendationProjectedMetricsResponseSchema,
  type GetRdsDatabaseRecommendationProjectedMetricsResponse,
} from "./models/get-rds-database-recommendation-projected-metrics-response.js";
export {
  getRdsDatabaseRecommendationsRequestSchema,
  type GetRdsDatabaseRecommendationsRequest,
} from "./models/get-rds-database-recommendations-request.js";
export {
  getRdsDatabaseRecommendationsResponseSchema,
  type GetRdsDatabaseRecommendationsResponse,
} from "./models/get-rds-database-recommendations-response.js";
export {
  getRecommendationErrorSchema,
  type GetRecommendationError,
} from "./models/get-recommendation-error.js";
export {
  getRecommendationPreferencesRequestSchema,
  type GetRecommendationPreferencesRequest,
} from "./models/get-recommendation-preferences-request.js";
export {
  getRecommendationPreferencesResponseSchema,
  type GetRecommendationPreferencesResponse,
} from "./models/get-recommendation-preferences-response.js";
export {
  getRecommendationSummariesRequestSchema,
  type GetRecommendationSummariesRequest,
} from "./models/get-recommendation-summaries-request.js";
export {
  getRecommendationSummariesResponseSchema,
  type GetRecommendationSummariesResponse,
} from "./models/get-recommendation-summaries-response.js";
export { gpuSchema, type Gpu } from "./models/gpu.js";
export { gpuInfoSchema, type GpuInfo } from "./models/gpu-info.js";
export { Headroom, headroomSchema } from "./models/headroom.js";
export {
  idempotencyTokenInUseExceptionSchema,
  type IdempotencyTokenInUseException,
} from "./models/idempotency-token-in-use-exception.js";
export {
  idempotencyTokenInUseExceptionErrorSchema,
  type IdempotencyTokenInUseExceptionError,
} from "./models/idempotency-token-in-use-exception-error.js";
export { Idle, idleSchema } from "./models/idle.js";
export { idleDimensionSchema, type IdleDimension } from "./models/idle-dimension.js";
export {
  idleEstimatedMonthlySavingsSchema,
  type IdleEstimatedMonthlySavings,
} from "./models/idle-estimated-monthly-savings.js";
export { idleRecommendationSchema, type IdleRecommendation } from "./models/idle-recommendation.js";
export {
  idleRecommendationErrorSchema,
  type IdleRecommendationError,
} from "./models/idle-recommendation-error.js";
export {
  idleRecommendationFilterSchema,
  type IdleRecommendationFilter,
} from "./models/idle-recommendation-filter.js";
export {
  idleSavingsOpportunitySchema,
  type IdleSavingsOpportunity,
} from "./models/idle-savings-opportunity.js";
export {
  idleSavingsOpportunityAfterDiscountsSchema,
  type IdleSavingsOpportunityAfterDiscounts,
} from "./models/idle-savings-opportunity-after-discounts.js";
export { idleSummarySchema, type IdleSummary } from "./models/idle-summary.js";
export { idleUtilizationMetricSchema, type IdleUtilizationMetric } from "./models/idle-utilization-metric.js";
export {
  IdleAwsComputeOptimizerOperationsApi,
  idleAwsComputeOptimizerOperationsApiSchema,
} from "./models/idle-aws-compute-optimizer-operations-api.js";
export {
  inferredWorkloadSavingSchema,
  type InferredWorkloadSaving,
} from "./models/inferred-workload-saving.js";
export { InferredWorkloadTypes, inferredWorkloadTypesSchema } from "./models/inferred-workload-types.js";
export {
  InferredWorkloadTypesAmazonEmr,
  inferredWorkloadTypesAmazonEmrSchema,
} from "./models/inferred-workload-types-amazon-emr.js";
export {
  InferredWorkloadTypesPutRecommendationPreferencesRequest,
  inferredWorkloadTypesPutRecommendationPreferencesRequestSchema,
} from "./models/inferred-workload-types-put-recommendation-preferences-request.js";
export {
  InferredWorkloadTypesRecommendationPreferencesDetail,
  inferredWorkloadTypesRecommendationPreferencesDetailSchema,
} from "./models/inferred-workload-types-recommendation-preferences-detail.js";
export {
  instanceEstimatedMonthlySavingsSchema,
  type InstanceEstimatedMonthlySavings,
} from "./models/instance-estimated-monthly-savings.js";
export { InstanceFinding, instanceFindingSchema } from "./models/instance-finding.js";
export {
  InstanceFindingReasonCode,
  instanceFindingReasonCodeSchema,
} from "./models/instance-finding-reason-code.js";
export {
  instanceRecommendationSchema,
  type InstanceRecommendation,
} from "./models/instance-recommendation.js";
export {
  instanceRecommendationOptionSchema,
  type InstanceRecommendationOption,
} from "./models/instance-recommendation-option.js";
export {
  instanceSavingsEstimationModeSchema,
  type InstanceSavingsEstimationMode,
} from "./models/instance-savings-estimation-mode.js";
export {
  instanceSavingsOpportunityAfterDiscountsSchema,
  type InstanceSavingsOpportunityAfterDiscounts,
} from "./models/instance-savings-opportunity-after-discounts.js";
export { InstanceState, instanceStateSchema } from "./models/instance-state.js";
export {
  integerCriteriaConditionSchema,
  type IntegerCriteriaCondition,
} from "./models/integer-criteria-condition.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  invalidParameterValueExceptionSchema,
  type InvalidParameterValueException,
} from "./models/invalid-parameter-value-exception.js";
export {
  invalidParameterValueExceptionErrorSchema,
  type InvalidParameterValueExceptionError,
} from "./models/invalid-parameter-value-exception-error.js";
export { jobFilterSchema, type JobFilter } from "./models/job-filter.js";
export {
  lambdaEffectiveRecommendationPreferencesSchema,
  type LambdaEffectiveRecommendationPreferences,
} from "./models/lambda-effective-recommendation-preferences.js";
export {
  lambdaEstimatedMonthlySavingsSchema,
  type LambdaEstimatedMonthlySavings,
} from "./models/lambda-estimated-monthly-savings.js";
export {
  lambdaFunctionMemoryProjectedMetricSchema,
  type LambdaFunctionMemoryProjectedMetric,
} from "./models/lambda-function-memory-projected-metric.js";
export {
  lambdaFunctionMemoryRecommendationOptionSchema,
  type LambdaFunctionMemoryRecommendationOption,
} from "./models/lambda-function-memory-recommendation-option.js";
export {
  lambdaFunctionRecommendationSchema,
  type LambdaFunctionRecommendation,
} from "./models/lambda-function-recommendation.js";
export {
  lambdaFunctionRecommendationFilterSchema,
  type LambdaFunctionRecommendationFilter,
} from "./models/lambda-function-recommendation-filter.js";
export {
  lambdaFunctionUtilizationMetricSchema,
  type LambdaFunctionUtilizationMetric,
} from "./models/lambda-function-utilization-metric.js";
export {
  lambdaSavingsEstimationModeSchema,
  type LambdaSavingsEstimationMode,
} from "./models/lambda-savings-estimation-mode.js";
export {
  lambdaSavingsOpportunityAfterDiscountsSchema,
  type LambdaSavingsOpportunityAfterDiscounts,
} from "./models/lambda-savings-opportunity-after-discounts.js";
export { LaunchType, launchTypeSchema } from "./models/launch-type.js";
export { licenseConfigurationSchema, type LicenseConfiguration } from "./models/license-configuration.js";
export { LicenseEdition, licenseEditionSchema } from "./models/license-edition.js";
export {
  LicenseEditionLicenseRecommendationOption,
  licenseEditionLicenseRecommendationOptionSchema,
} from "./models/license-edition-license-recommendation-option.js";
export { LicenseModel, licenseModelSchema } from "./models/license-model.js";
export {
  LicenseModelLicenseRecommendationOption,
  licenseModelLicenseRecommendationOptionSchema,
} from "./models/license-model-license-recommendation-option.js";
export { LicenseName, licenseNameSchema } from "./models/license-name.js";
export { licenseRecommendationSchema, type LicenseRecommendation } from "./models/license-recommendation.js";
export {
  licenseRecommendationFilterSchema,
  type LicenseRecommendationFilter,
} from "./models/license-recommendation-filter.js";
export {
  licenseRecommendationOptionSchema,
  type LicenseRecommendationOption,
} from "./models/license-recommendation-option.js";
export { listAccountsRequestSchema, type ListAccountsRequest } from "./models/list-accounts-request.js";
export { listAccountsResponseSchema, type ListAccountsResponse } from "./models/list-accounts-response.js";
export {
  listAutomationEventStepsRequestSchema,
  type ListAutomationEventStepsRequest,
} from "./models/list-automation-event-steps-request.js";
export {
  listAutomationEventStepsResponseSchema,
  type ListAutomationEventStepsResponse,
} from "./models/list-automation-event-steps-response.js";
export {
  listAutomationEventSummariesRequestSchema,
  type ListAutomationEventSummariesRequest,
} from "./models/list-automation-event-summaries-request.js";
export {
  listAutomationEventSummariesResponseSchema,
  type ListAutomationEventSummariesResponse,
} from "./models/list-automation-event-summaries-response.js";
export {
  listAutomationEventsRequestSchema,
  type ListAutomationEventsRequest,
} from "./models/list-automation-events-request.js";
export {
  listAutomationEventsResponseSchema,
  type ListAutomationEventsResponse,
} from "./models/list-automation-events-response.js";
export {
  listAutomationRulePreviewRequestSchema,
  type ListAutomationRulePreviewRequest,
} from "./models/list-automation-rule-preview-request.js";
export {
  listAutomationRulePreviewResponseSchema,
  type ListAutomationRulePreviewResponse,
} from "./models/list-automation-rule-preview-response.js";
export {
  listAutomationRulePreviewSummariesRequestSchema,
  type ListAutomationRulePreviewSummariesRequest,
} from "./models/list-automation-rule-preview-summaries-request.js";
export {
  listAutomationRulePreviewSummariesResponseSchema,
  type ListAutomationRulePreviewSummariesResponse,
} from "./models/list-automation-rule-preview-summaries-response.js";
export {
  listAutomationRulesRequestSchema,
  type ListAutomationRulesRequest,
} from "./models/list-automation-rules-request.js";
export {
  listAutomationRulesResponseSchema,
  type ListAutomationRulesResponse,
} from "./models/list-automation-rules-response.js";
export {
  listRecommendedActionSummariesRequestSchema,
  type ListRecommendedActionSummariesRequest,
} from "./models/list-recommended-action-summaries-request.js";
export {
  listRecommendedActionSummariesResponseSchema,
  type ListRecommendedActionSummariesResponse,
} from "./models/list-recommended-action-summaries-response.js";
export {
  listRecommendedActionsRequestSchema,
  type ListRecommendedActionsRequest,
} from "./models/list-recommended-actions-request.js";
export {
  listRecommendedActionsResponseSchema,
  type ListRecommendedActionsResponse,
} from "./models/list-recommended-actions-response.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { LookBackPeriod, lookBackPeriodSchema } from "./models/look-back-period.js";
export {
  LookBackPeriodAwsComputeOptimizerOperationsApi,
  lookBackPeriodAwsComputeOptimizerOperationsApiSchema,
} from "./models/look-back-period-aws-compute-optimizer-operations-api.js";
export {
  LookBackPeriodEbsEffectiveRecommendationPreferences,
  lookBackPeriodEbsEffectiveRecommendationPreferencesSchema,
} from "./models/look-back-period-ebs-effective-recommendation-preferences.js";
export {
  LookBackPeriodEcsEffectiveRecommendationPreferences,
  lookBackPeriodEcsEffectiveRecommendationPreferencesSchema,
} from "./models/look-back-period-ecs-effective-recommendation-preferences.js";
export {
  LookBackPeriodGetEffectiveRecommendationPreferencesResponse,
  lookBackPeriodGetEffectiveRecommendationPreferencesResponseSchema,
} from "./models/look-back-period-get-effective-recommendation-preferences-response.js";
export {
  LookBackPeriodPutRecommendationPreferencesRequest,
  lookBackPeriodPutRecommendationPreferencesRequestSchema,
} from "./models/look-back-period-put-recommendation-preferences-request.js";
export {
  LookBackPeriodRecommendationPreferencesDetail,
  lookBackPeriodRecommendationPreferencesDetailSchema,
} from "./models/look-back-period-recommendation-preferences-detail.js";
export {
  memorySizeConfigurationSchema,
  type MemorySizeConfiguration,
} from "./models/memory-size-configuration.js";
export { MetricName, metricNameSchema } from "./models/metric-name.js";
export { metricSourceSchema, type MetricSource } from "./models/metric-source.js";
export { MigrationEffort, migrationEffortSchema } from "./models/migration-effort.js";
export { Name, nameSchema } from "./models/name.js";
export {
  NameAwsComputeOptimizerOperationsApi,
  nameAwsComputeOptimizerOperationsApiSchema,
} from "./models/name-aws-compute-optimizer-operations-api.js";
export { NameEbsFilter, nameEbsFilterSchema } from "./models/name-ebs-filter.js";
export {
  NameEbsUtilizationMetric,
  nameEbsUtilizationMetricSchema,
} from "./models/name-ebs-utilization-metric.js";
export {
  NameEcsServiceProjectedMetric,
  nameEcsServiceProjectedMetricSchema,
} from "./models/name-ecs-service-projected-metric.js";
export {
  NameEcsServiceProjectedUtilizationMetric,
  nameEcsServiceProjectedUtilizationMetricSchema,
} from "./models/name-ecs-service-projected-utilization-metric.js";
export {
  NameEcsServiceRecommendationFilter,
  nameEcsServiceRecommendationFilterSchema,
} from "./models/name-ecs-service-recommendation-filter.js";
export {
  NameEcsServiceUtilizationMetric,
  nameEcsServiceUtilizationMetricSchema,
} from "./models/name-ecs-service-utilization-metric.js";
export {
  NameEffectivePreferredResource,
  nameEffectivePreferredResourceSchema,
} from "./models/name-effective-preferred-resource.js";
export { NameEnrollmentFilter, nameEnrollmentFilterSchema } from "./models/name-enrollment-filter.js";
export { NameFilter, nameFilterSchema } from "./models/name-filter.js";
export { NameIdleSummary, nameIdleSummarySchema } from "./models/name-idle-summary.js";
export {
  NameIdleUtilizationMetric,
  nameIdleUtilizationMetricSchema,
} from "./models/name-idle-utilization-metric.js";
export { NameJobFilter, nameJobFilterSchema } from "./models/name-job-filter.js";
export {
  NameLambdaFunctionMemoryProjectedMetric,
  nameLambdaFunctionMemoryProjectedMetricSchema,
} from "./models/name-lambda-function-memory-projected-metric.js";
export {
  NameLambdaFunctionRecommendationFilter,
  nameLambdaFunctionRecommendationFilterSchema,
} from "./models/name-lambda-function-recommendation-filter.js";
export {
  NameLambdaFunctionUtilizationMetric,
  nameLambdaFunctionUtilizationMetricSchema,
} from "./models/name-lambda-function-utilization-metric.js";
export {
  NameLicenseRecommendationFilter,
  nameLicenseRecommendationFilterSchema,
} from "./models/name-license-recommendation-filter.js";
export { NamePreferredResource, namePreferredResourceSchema } from "./models/name-preferred-resource.js";
export { NameProjectedMetric, nameProjectedMetricSchema } from "./models/name-projected-metric.js";
export {
  NameRdsdbRecommendationFilter,
  nameRdsdbRecommendationFilterSchema,
} from "./models/name-rdsdb-recommendation-filter.js";
export {
  NameRdsdbUtilizationMetric,
  nameRdsdbUtilizationMetricSchema,
} from "./models/name-rdsdb-utilization-metric.js";
export {
  NameRdsDatabaseProjectedMetric,
  nameRdsDatabaseProjectedMetricSchema,
} from "./models/name-rds-database-projected-metric.js";
export { NameReasonCodeSummary, nameReasonCodeSummarySchema } from "./models/name-reason-code-summary.js";
export { NameScope, nameScopeSchema } from "./models/name-scope.js";
export { NameSummary, nameSummarySchema } from "./models/name-summary.js";
export { Order, orderSchema } from "./models/order.js";
export { orderBySchema, type OrderBy } from "./models/order-by.js";
export {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./models/organization-configuration.js";
export { OrganizationRuleMode, organizationRuleModeSchema } from "./models/organization-rule-mode.js";
export { organizationScopeSchema, type OrganizationScope } from "./models/organization-scope.js";
export { PlatformDifference, platformDifferenceSchema } from "./models/platform-difference.js";
export { preferredResourceSchema, type PreferredResource } from "./models/preferred-resource.js";
export { previewResultSchema, type PreviewResult } from "./models/preview-result.js";
export { previewResultSummarySchema, type PreviewResultSummary } from "./models/preview-result-summary.js";
export { projectedMetricSchema, type ProjectedMetric } from "./models/projected-metric.js";
export { Provider, providerSchema } from "./models/provider.js";
export {
  putRecommendationPreferencesRequestSchema,
  type PutRecommendationPreferencesRequest,
} from "./models/put-recommendation-preferences-request.js";
export {
  rdsdbInstanceRecommendationOptionSchema,
  type RdsdbInstanceRecommendationOption,
} from "./models/rdsdb-instance-recommendation-option.js";
export { rdsdbRecommendationSchema, type RdsdbRecommendation } from "./models/rdsdb-recommendation.js";
export {
  rdsdbRecommendationFilterSchema,
  type RdsdbRecommendationFilter,
} from "./models/rdsdb-recommendation-filter.js";
export {
  rdsdbStorageRecommendationOptionSchema,
  type RdsdbStorageRecommendationOption,
} from "./models/rdsdb-storage-recommendation-option.js";
export {
  rdsdbUtilizationMetricSchema,
  type RdsdbUtilizationMetric,
} from "./models/rdsdb-utilization-metric.js";
export {
  rdsDatabaseProjectedMetricSchema,
  type RdsDatabaseProjectedMetric,
} from "./models/rds-database-projected-metric.js";
export {
  rdsDatabaseRecommendedOptionProjectedMetricSchema,
  type RdsDatabaseRecommendedOptionProjectedMetric,
} from "./models/rds-database-recommended-option-projected-metric.js";
export {
  rdsEffectiveRecommendationPreferencesSchema,
  type RdsEffectiveRecommendationPreferences,
} from "./models/rds-effective-recommendation-preferences.js";
export {
  rdsInstanceEstimatedMonthlySavingsSchema,
  type RdsInstanceEstimatedMonthlySavings,
} from "./models/rds-instance-estimated-monthly-savings.js";
export {
  rdsInstanceSavingsOpportunityAfterDiscountsSchema,
  type RdsInstanceSavingsOpportunityAfterDiscounts,
} from "./models/rds-instance-savings-opportunity-after-discounts.js";
export {
  rdsSavingsEstimationModeSchema,
  type RdsSavingsEstimationMode,
} from "./models/rds-savings-estimation-mode.js";
export {
  rdsStorageEstimatedMonthlySavingsSchema,
  type RdsStorageEstimatedMonthlySavings,
} from "./models/rds-storage-estimated-monthly-savings.js";
export {
  rdsStorageSavingsOpportunityAfterDiscountsSchema,
  type RdsStorageSavingsOpportunityAfterDiscounts,
} from "./models/rds-storage-savings-opportunity-after-discounts.js";
export { reasonCodeSummarySchema, type ReasonCodeSummary } from "./models/reason-code-summary.js";
export {
  recommendationExportJobSchema,
  type RecommendationExportJob,
} from "./models/recommendation-export-job.js";
export {
  RecommendationPreferenceName,
  recommendationPreferenceNameSchema,
} from "./models/recommendation-preference-name.js";
export {
  recommendationPreferencesSchema,
  type RecommendationPreferences,
} from "./models/recommendation-preferences.js";
export {
  recommendationPreferencesDetailSchema,
  type RecommendationPreferencesDetail,
} from "./models/recommendation-preferences-detail.js";
export {
  RecommendationResourceType,
  recommendationResourceTypeSchema,
} from "./models/recommendation-resource-type.js";
export { recommendationSourceSchema, type RecommendationSource } from "./models/recommendation-source.js";
export {
  RecommendationSourceType,
  recommendationSourceTypeSchema,
} from "./models/recommendation-source-type.js";
export { recommendationSummarySchema, type RecommendationSummary } from "./models/recommendation-summary.js";
export { recommendedActionSchema, type RecommendedAction } from "./models/recommended-action.js";
export {
  recommendedActionFilterSchema,
  type RecommendedActionFilter,
} from "./models/recommended-action-filter.js";
export {
  recommendedActionSummarySchema,
  type RecommendedActionSummary,
} from "./models/recommended-action-summary.js";
export {
  recommendedActionTotalSchema,
  type RecommendedActionTotal,
} from "./models/recommended-action-total.js";
export { RecommendedActionType, recommendedActionTypeSchema } from "./models/recommended-action-type.js";
export {
  RecommendedActionTypePreviewResult,
  recommendedActionTypePreviewResultSchema,
} from "./models/recommended-action-type-preview-result.js";
export {
  RecommendedActionTypeRecommendedAction,
  recommendedActionTypeRecommendedActionSchema,
} from "./models/recommended-action-type-recommended-action.js";
export {
  recommendedOptionProjectedMetricSchema,
  type RecommendedOptionProjectedMetric,
} from "./models/recommended-option-projected-metric.js";
export { resourceDetailsSchema, type ResourceDetails } from "./models/resource-details.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  resourceTagsCriteriaConditionSchema,
  type ResourceTagsCriteriaCondition,
} from "./models/resource-tags-criteria-condition.js";
export { ResourceType, resourceTypeSchema } from "./models/resource-type.js";
export {
  ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi,
  resourceTypeAwsComputeOptimizerAwsComputeOptimizerApiSchema,
} from "./models/resource-type-aws-compute-optimizer-aws-compute-optimizer-api.js";
export {
  ResourceTypeAwsComputeOptimizerOperationsApi,
  resourceTypeAwsComputeOptimizerOperationsApiSchema,
} from "./models/resource-type-aws-compute-optimizer-operations-api.js";
export {
  ResourceTypeGetRecommendationPreferencesRequest,
  resourceTypeGetRecommendationPreferencesRequestSchema,
} from "./models/resource-type-get-recommendation-preferences-request.js";
export {
  ResourceTypeIdleRecommendationError,
  resourceTypeIdleRecommendationErrorSchema,
} from "./models/resource-type-idle-recommendation-error.js";
export {
  ResourceTypeRecommendationExportJob,
  resourceTypeRecommendationExportJobSchema,
} from "./models/resource-type-recommendation-export-job.js";
export {
  ResourceTypeVariantSwisbd,
  resourceTypeVariantSwisbdSchema,
} from "./models/resource-type-variant-swisbd.js";
export {
  ResourceTypeWithoutEc2Instance,
  resourceTypeWithoutEc2InstanceSchema,
} from "./models/resource-type-without-ec2-instance.js";
export {
  rollbackAutomationEventRequestSchema,
  type RollbackAutomationEventRequest,
} from "./models/rollback-automation-event-request.js";
export {
  rollbackAutomationEventResponseSchema,
  type RollbackAutomationEventResponse,
} from "./models/rollback-automation-event-response.js";
export { RuleApplyOrder, ruleApplyOrderSchema } from "./models/rule-apply-order.js";
export { rulePreviewTotalSchema, type RulePreviewTotal } from "./models/rule-preview-total.js";
export { RuleType, ruleTypeSchema } from "./models/rule-type.js";
export {
  RuleTypeCreateAutomationRuleRequest,
  ruleTypeCreateAutomationRuleRequestSchema,
} from "./models/rule-type-create-automation-rule-request.js";
export {
  RuleTypeCreateAutomationRuleResponse,
  ruleTypeCreateAutomationRuleResponseSchema,
} from "./models/rule-type-create-automation-rule-response.js";
export {
  RuleTypeGetAutomationRuleResponse,
  ruleTypeGetAutomationRuleResponseSchema,
} from "./models/rule-type-get-automation-rule-response.js";
export {
  RuleTypeListAutomationRulePreviewSummariesRequest,
  ruleTypeListAutomationRulePreviewSummariesRequestSchema,
} from "./models/rule-type-list-automation-rule-preview-summaries-request.js";
export {
  RuleTypeUpdateAutomationRuleRequest,
  ruleTypeUpdateAutomationRuleRequestSchema,
} from "./models/rule-type-update-automation-rule-request.js";
export {
  RuleTypeUpdateAutomationRuleResponse,
  ruleTypeUpdateAutomationRuleResponseSchema,
} from "./models/rule-type-update-automation-rule-response.js";
export { s3DestinationSchema, type S3Destination } from "./models/s3-destination.js";
export { s3DestinationConfigSchema, type S3DestinationConfig } from "./models/s3-destination-config.js";
export { SavingsEstimationMode, savingsEstimationModeSchema } from "./models/savings-estimation-mode.js";
export {
  SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi,
  savingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApiSchema,
} from "./models/savings-estimation-mode-aws-compute-optimizer-aws-compute-optimizer-api.js";
export {
  SavingsEstimationModePutRecommendationPreferencesRequest,
  savingsEstimationModePutRecommendationPreferencesRequestSchema,
} from "./models/savings-estimation-mode-put-recommendation-preferences-request.js";
export { savingsOpportunitySchema, type SavingsOpportunity } from "./models/savings-opportunity.js";
export { scheduleSchema, type Schedule } from "./models/schedule.js";
export { scopeSchema, type Scope } from "./models/scope.js";
export { serviceConfigurationSchema, type ServiceConfiguration } from "./models/service-configuration.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "./models/service-unavailable-exception.js";
export {
  serviceUnavailableExceptionErrorSchema,
  type ServiceUnavailableExceptionError,
} from "./models/service-unavailable-exception-error.js";
export { Source, sourceSchema } from "./models/source.js";
export {
  SourceAwsComputeOptimizerOperationsApi,
  sourceAwsComputeOptimizerOperationsApiSchema,
} from "./models/source-aws-compute-optimizer-operations-api.js";
export {
  SourceEbsSavingsEstimationMode,
  sourceEbsSavingsEstimationModeSchema,
} from "./models/source-ebs-savings-estimation-mode.js";
export {
  SourceEcsSavingsEstimationMode,
  sourceEcsSavingsEstimationModeSchema,
} from "./models/source-ecs-savings-estimation-mode.js";
export {
  SourceInstanceSavingsEstimationMode,
  sourceInstanceSavingsEstimationModeSchema,
} from "./models/source-instance-savings-estimation-mode.js";
export {
  SourceLambdaSavingsEstimationMode,
  sourceLambdaSavingsEstimationModeSchema,
} from "./models/source-lambda-savings-estimation-mode.js";
export {
  startAutomationEventRequestSchema,
  type StartAutomationEventRequest,
} from "./models/start-automation-event-request.js";
export {
  startAutomationEventResponseSchema,
  type StartAutomationEventResponse,
} from "./models/start-automation-event-response.js";
export { Stat, statSchema } from "./models/stat.js";
export { Statistic, statisticSchema } from "./models/statistic.js";
export {
  StatisticEcsServiceProjectedUtilizationMetric,
  statisticEcsServiceProjectedUtilizationMetricSchema,
} from "./models/statistic-ecs-service-projected-utilization-metric.js";
export {
  StatisticLambdaFunctionMemoryProjectedMetric,
  statisticLambdaFunctionMemoryProjectedMetricSchema,
} from "./models/statistic-lambda-function-memory-projected-metric.js";
export {
  StatisticRdsdbUtilizationMetric,
  statisticRdsdbUtilizationMetricSchema,
} from "./models/statistic-rdsdb-utilization-metric.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusCode, statusCodeSchema } from "./models/status-code.js";
export {
  StatusAwsComputeOptimizerAutomationRuleApi,
  statusAwsComputeOptimizerAutomationRuleApiSchema,
} from "./models/status-aws-compute-optimizer-automation-rule-api.js";
export {
  StatusAwsComputeOptimizerAwsComputeOptimizerApi,
  statusAwsComputeOptimizerAwsComputeOptimizerApiSchema,
} from "./models/status-aws-compute-optimizer-aws-compute-optimizer-api.js";
export {
  StatusAwsComputeOptimizerOperationsApi,
  statusAwsComputeOptimizerOperationsApiSchema,
} from "./models/status-aws-compute-optimizer-operations-api.js";
export {
  StatusCreateAutomationRuleRequest,
  statusCreateAutomationRuleRequestSchema,
} from "./models/status-create-automation-rule-request.js";
export {
  StatusCreateAutomationRuleResponse,
  statusCreateAutomationRuleResponseSchema,
} from "./models/status-create-automation-rule-response.js";
export {
  StatusRecommendationExportJob,
  statusRecommendationExportJobSchema,
} from "./models/status-recommendation-export-job.js";
export {
  StatusUpdateAutomationRuleRequest,
  statusUpdateAutomationRuleRequestSchema,
} from "./models/status-update-automation-rule-request.js";
export {
  StatusUpdateAutomationRuleResponse,
  statusUpdateAutomationRuleResponseSchema,
} from "./models/status-update-automation-rule-response.js";
export {
  StatusUpdateEnrollmentConfigurationRequest,
  statusUpdateEnrollmentConfigurationRequestSchema,
} from "./models/status-update-enrollment-configuration-request.js";
export {
  StatusUpdateEnrollmentConfigurationResponse,
  statusUpdateEnrollmentConfigurationResponseSchema,
} from "./models/status-update-enrollment-configuration-response.js";
export {
  StatusUpdateEnrollmentStatusRequest,
  statusUpdateEnrollmentStatusRequestSchema,
} from "./models/status-update-enrollment-status-request.js";
export { StatusVariantNqedln, statusVariantNqedlnSchema } from "./models/status-variant-nqedln.js";
export { StepStatus, stepStatusSchema } from "./models/step-status.js";
export { StepType, stepTypeSchema } from "./models/step-type.js";
export { StorageFinding, storageFindingSchema } from "./models/storage-finding.js";
export {
  StorageFindingReasonCode,
  storageFindingReasonCodeSchema,
} from "./models/storage-finding-reason-code.js";
export {
  stringCriteriaConditionSchema,
  type StringCriteriaCondition,
} from "./models/string-criteria-condition.js";
export { summarySchema, type Summary } from "./models/summary.js";
export { summaryDimensionSchema, type SummaryDimension } from "./models/summary-dimension.js";
export { summaryTotalsSchema, type SummaryTotals } from "./models/summary-totals.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { Threshold, thresholdSchema } from "./models/threshold.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { timePeriodSchema, type TimePeriod } from "./models/time-period.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateAutomationRuleRequestSchema,
  type UpdateAutomationRuleRequest,
} from "./models/update-automation-rule-request.js";
export {
  updateAutomationRuleResponseSchema,
  type UpdateAutomationRuleResponse,
} from "./models/update-automation-rule-response.js";
export {
  updateEnrollmentConfigurationRequestSchema,
  type UpdateEnrollmentConfigurationRequest,
} from "./models/update-enrollment-configuration-request.js";
export {
  updateEnrollmentConfigurationResponseSchema,
  type UpdateEnrollmentConfigurationResponse,
} from "./models/update-enrollment-configuration-response.js";
export {
  updateEnrollmentStatusRequestSchema,
  type UpdateEnrollmentStatusRequest,
} from "./models/update-enrollment-status-request.js";
export {
  updateEnrollmentStatusResponseSchema,
  type UpdateEnrollmentStatusResponse,
} from "./models/update-enrollment-status-response.js";
export { utilizationMetricSchema, type UtilizationMetric } from "./models/utilization-metric.js";
export { utilizationPreferenceSchema, type UtilizationPreference } from "./models/utilization-preference.js";
export { volumeConfigurationSchema, type VolumeConfiguration } from "./models/volume-configuration.js";
export { volumeRecommendationSchema, type VolumeRecommendation } from "./models/volume-recommendation.js";
export {
  volumeRecommendationOptionSchema,
  type VolumeRecommendationOption,
} from "./models/volume-recommendation-option.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsComputeOptimizerAutomationEventApi,
  xAmzTargetAwsComputeOptimizerAutomationEventApiSchema,
} from "./models/xamz-target-aws-compute-optimizer-automation-event-api.js";
export {
  XAmzTargetAwsComputeOptimizerAutomationRuleApi,
  xAmzTargetAwsComputeOptimizerAutomationRuleApiSchema,
} from "./models/xamz-target-aws-compute-optimizer-automation-rule-api.js";
export {
  XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi,
  xAmzTargetAwsComputeOptimizerAwsComputeOptimizerApiSchema,
} from "./models/xamz-target-aws-compute-optimizer-aws-compute-optimizer-api.js";
export {
  XAmzTargetAwsComputeOptimizerOperationsApi,
  xAmzTargetAwsComputeOptimizerOperationsApiSchema,
} from "./models/xamz-target-aws-compute-optimizer-operations-api.js";
export {
  XAmzTargetDeleteAutomationRule,
  xAmzTargetDeleteAutomationRuleSchema,
} from "./models/xamz-target-delete-automation-rule.js";
export {
  XAmzTargetDescribeRecommendationExportJobs,
  xAmzTargetDescribeRecommendationExportJobsSchema,
} from "./models/xamz-target-describe-recommendation-export-jobs.js";
export {
  XAmzTargetDisassociateAccounts,
  xAmzTargetDisassociateAccountsSchema,
} from "./models/xamz-target-disassociate-accounts.js";
export {
  XAmzTargetExportAutoScalingGroupRecommendations,
  xAmzTargetExportAutoScalingGroupRecommendationsSchema,
} from "./models/xamz-target-export-auto-scaling-group-recommendations.js";
export {
  XAmzTargetExportEbsVolumeRecommendations,
  xAmzTargetExportEbsVolumeRecommendationsSchema,
} from "./models/xamz-target-export-ebs-volume-recommendations.js";
export {
  XAmzTargetExportEc2InstanceRecommendations,
  xAmzTargetExportEc2InstanceRecommendationsSchema,
} from "./models/xamz-target-export-ec2-instance-recommendations.js";
export {
  XAmzTargetExportEcsServiceRecommendations,
  xAmzTargetExportEcsServiceRecommendationsSchema,
} from "./models/xamz-target-export-ecs-service-recommendations.js";
export {
  XAmzTargetExportIdleRecommendations,
  xAmzTargetExportIdleRecommendationsSchema,
} from "./models/xamz-target-export-idle-recommendations.js";
export {
  XAmzTargetExportLambdaFunctionRecommendations,
  xAmzTargetExportLambdaFunctionRecommendationsSchema,
} from "./models/xamz-target-export-lambda-function-recommendations.js";
export {
  XAmzTargetExportLicenseRecommendations,
  xAmzTargetExportLicenseRecommendationsSchema,
} from "./models/xamz-target-export-license-recommendations.js";
export {
  XAmzTargetExportRdsDatabaseRecommendations,
  xAmzTargetExportRdsDatabaseRecommendationsSchema,
} from "./models/xamz-target-export-rds-database-recommendations.js";
export {
  XAmzTargetGetAutoScalingGroupRecommendations,
  xAmzTargetGetAutoScalingGroupRecommendationsSchema,
} from "./models/xamz-target-get-auto-scaling-group-recommendations.js";
export {
  XAmzTargetGetAutomationRule,
  xAmzTargetGetAutomationRuleSchema,
} from "./models/xamz-target-get-automation-rule.js";
export {
  XAmzTargetGetEbsVolumeRecommendations,
  xAmzTargetGetEbsVolumeRecommendationsSchema,
} from "./models/xamz-target-get-ebs-volume-recommendations.js";
export {
  XAmzTargetGetEc2InstanceRecommendations,
  xAmzTargetGetEc2InstanceRecommendationsSchema,
} from "./models/xamz-target-get-ec2-instance-recommendations.js";
export {
  XAmzTargetGetEc2RecommendationProjectedMetrics,
  xAmzTargetGetEc2RecommendationProjectedMetricsSchema,
} from "./models/xamz-target-get-ec2-recommendation-projected-metrics.js";
export {
  XAmzTargetGetEcsServiceRecommendationProjectedMetrics,
  xAmzTargetGetEcsServiceRecommendationProjectedMetricsSchema,
} from "./models/xamz-target-get-ecs-service-recommendation-projected-metrics.js";
export {
  XAmzTargetGetEcsServiceRecommendations,
  xAmzTargetGetEcsServiceRecommendationsSchema,
} from "./models/xamz-target-get-ecs-service-recommendations.js";
export {
  XAmzTargetGetEffectiveRecommendationPreferences,
  xAmzTargetGetEffectiveRecommendationPreferencesSchema,
} from "./models/xamz-target-get-effective-recommendation-preferences.js";
export {
  XAmzTargetGetEnrollmentConfiguration,
  xAmzTargetGetEnrollmentConfigurationSchema,
} from "./models/xamz-target-get-enrollment-configuration.js";
export {
  XAmzTargetGetEnrollmentStatus,
  xAmzTargetGetEnrollmentStatusSchema,
} from "./models/xamz-target-get-enrollment-status.js";
export {
  XAmzTargetGetEnrollmentStatusesForOrganization,
  xAmzTargetGetEnrollmentStatusesForOrganizationSchema,
} from "./models/xamz-target-get-enrollment-statuses-for-organization.js";
export {
  XAmzTargetGetIdleRecommendations,
  xAmzTargetGetIdleRecommendationsSchema,
} from "./models/xamz-target-get-idle-recommendations.js";
export {
  XAmzTargetGetLambdaFunctionRecommendations,
  xAmzTargetGetLambdaFunctionRecommendationsSchema,
} from "./models/xamz-target-get-lambda-function-recommendations.js";
export {
  XAmzTargetGetLicenseRecommendations,
  xAmzTargetGetLicenseRecommendationsSchema,
} from "./models/xamz-target-get-license-recommendations.js";
export {
  XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics,
  xAmzTargetGetRdsDatabaseRecommendationProjectedMetricsSchema,
} from "./models/xamz-target-get-rds-database-recommendation-projected-metrics.js";
export {
  XAmzTargetGetRdsDatabaseRecommendations,
  xAmzTargetGetRdsDatabaseRecommendationsSchema,
} from "./models/xamz-target-get-rds-database-recommendations.js";
export {
  XAmzTargetGetRecommendationPreferences,
  xAmzTargetGetRecommendationPreferencesSchema,
} from "./models/xamz-target-get-recommendation-preferences.js";
export {
  XAmzTargetGetRecommendationSummaries,
  xAmzTargetGetRecommendationSummariesSchema,
} from "./models/xamz-target-get-recommendation-summaries.js";
export { XAmzTargetListAccounts, xAmzTargetListAccountsSchema } from "./models/xamz-target-list-accounts.js";
export {
  XAmzTargetListAutomationEventSteps,
  xAmzTargetListAutomationEventStepsSchema,
} from "./models/xamz-target-list-automation-event-steps.js";
export {
  XAmzTargetListAutomationEventSummaries,
  xAmzTargetListAutomationEventSummariesSchema,
} from "./models/xamz-target-list-automation-event-summaries.js";
export {
  XAmzTargetListAutomationEvents,
  xAmzTargetListAutomationEventsSchema,
} from "./models/xamz-target-list-automation-events.js";
export {
  XAmzTargetListAutomationRulePreview,
  xAmzTargetListAutomationRulePreviewSchema,
} from "./models/xamz-target-list-automation-rule-preview.js";
export {
  XAmzTargetListAutomationRulePreviewSummaries,
  xAmzTargetListAutomationRulePreviewSummariesSchema,
} from "./models/xamz-target-list-automation-rule-preview-summaries.js";
export {
  XAmzTargetListAutomationRules,
  xAmzTargetListAutomationRulesSchema,
} from "./models/xamz-target-list-automation-rules.js";
export {
  XAmzTargetListRecommendedActionSummaries,
  xAmzTargetListRecommendedActionSummariesSchema,
} from "./models/xamz-target-list-recommended-action-summaries.js";
export {
  XAmzTargetListRecommendedActions,
  xAmzTargetListRecommendedActionsSchema,
} from "./models/xamz-target-list-recommended-actions.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetPutRecommendationPreferences,
  xAmzTargetPutRecommendationPreferencesSchema,
} from "./models/xamz-target-put-recommendation-preferences.js";
export {
  XAmzTargetStartAutomationEvent,
  xAmzTargetStartAutomationEventSchema,
} from "./models/xamz-target-start-automation-event.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateAutomationRule,
  xAmzTargetUpdateAutomationRuleSchema,
} from "./models/xamz-target-update-automation-rule.js";
export {
  XAmzTargetUpdateEnrollmentConfiguration,
  xAmzTargetUpdateEnrollmentConfigurationSchema,
} from "./models/xamz-target-update-enrollment-configuration.js";
export {
  XAmzTargetUpdateEnrollmentStatus,
  xAmzTargetUpdateEnrollmentStatusSchema,
} from "./models/xamz-target-update-enrollment-status.js";

export {
  CoreError as AmazonComputeOptimizerError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
