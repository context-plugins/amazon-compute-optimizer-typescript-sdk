import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldsToExportExportLicenseRecommendationsRequest = {
  AccountId: "AccountId",
  ResourceArn: "ResourceArn",
  LookbackPeriodInDays: "LookbackPeriodInDays",
  LastRefreshTimestamp: "LastRefreshTimestamp",
  Finding: "Finding",
  FindingReasonCodes: "FindingReasonCodes",
  CurrentLicenseConfigurationNumberOfCores: "CurrentLicenseConfigurationNumberOfCores",
  CurrentLicenseConfigurationInstanceType: "CurrentLicenseConfigurationInstanceType",
  CurrentLicenseConfigurationOperatingSystem: "CurrentLicenseConfigurationOperatingSystem",
  CurrentLicenseConfigurationLicenseName: "CurrentLicenseConfigurationLicenseName",
  CurrentLicenseConfigurationLicenseEdition: "CurrentLicenseConfigurationLicenseEdition",
  CurrentLicenseConfigurationLicenseModel: "CurrentLicenseConfigurationLicenseModel",
  CurrentLicenseConfigurationLicenseVersion: "CurrentLicenseConfigurationLicenseVersion",
  CurrentLicenseConfigurationMetricsSource: "CurrentLicenseConfigurationMetricsSource",
  RecommendationOptionsOperatingSystem: "RecommendationOptionsOperatingSystem",
  RecommendationOptionsLicenseEdition: "RecommendationOptionsLicenseEdition",
  RecommendationOptionsLicenseModel: "RecommendationOptionsLicenseModel",
  RecommendationOptionsSavingsOpportunityPercentage: "RecommendationOptionsSavingsOpportunityPercentage",
  RecommendationOptionsEstimatedMonthlySavingsCurrency:
    "RecommendationOptionsEstimatedMonthlySavingsCurrency",
  RecommendationOptionsEstimatedMonthlySavingsValue: "RecommendationOptionsEstimatedMonthlySavingsValue",
  Tags: "Tags",
} as const;
export type FieldsToExportExportLicenseRecommendationsRequest =
  | (typeof FieldsToExportExportLicenseRecommendationsRequest)[keyof typeof FieldsToExportExportLicenseRecommendationsRequest]
  | (string & {});

export const fieldsToExportExportLicenseRecommendationsRequestSchema: EnumSchema<FieldsToExportExportLicenseRecommendationsRequest> =
  s.enumOf<FieldsToExportExportLicenseRecommendationsRequest>(
    FieldsToExportExportLicenseRecommendationsRequest,
  );
