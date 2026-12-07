import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldsToExportExportEc2InstanceRecommendationsRequestSchema,
  type FieldsToExportExportEc2InstanceRecommendationsRequest,
} from "./fields-to-export-export-ec2-instance-recommendations-request.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  recommendationPreferencesSchema,
  type RecommendationPreferences,
} from "./recommendation-preferences.js";
import { s3DestinationConfigSchema, type S3DestinationConfig } from "./s3-destination-config.js";

export type ExportEc2InstanceRecommendationsRequest = {
  /**
   * The IDs of the Amazon Web Services accounts for which to export instance recommendations. If
   * your account is the management account of an organization, use this parameter to specify the
   * member account for which you want to export recommendations. This parameter cannot be specified
   * together with the include member accounts parameter. The parameters are mutually exclusive.
   * Recommendations for member accounts are not included in the export if this parameter, or the
   * include member accounts parameter, is omitted. You can specify multiple account IDs per
   * request.
   */
  accountIds?: string[];
  /**
   * An array of objects to specify a filter that exports a more specific set of instance
   * recommendations.
   */
  filters?: Filter[];
  /**
   * The recommendations data to include in the export file. For more information about the fields
   * that can be exported, see Exported files in the Compute Optimizer User Guide.
   */
  fieldsToExport?: FieldsToExportExportEc2InstanceRecommendationsRequest[];
  s3DestinationConfig: S3DestinationConfig;
  /** The format of the export file. The only export file format currently supported is Csv. */
  fileFormat?: FileFormat;
  /**
   * Indicates whether to include recommendations for resources in all member accounts of the
   * organization if your account is the management account of an organization. The member accounts
   * must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be
   * enabled in the organization account. For more information, see Compute Optimizer and Amazon Web
   * Services Organizations trusted access in the Compute Optimizer User Guide. Recommendations for
   * member accounts of the organization are not included in the export file if this parameter is
   * omitted. Recommendations for member acc
   */
  includeMemberAccounts?: boolean;
  recommendationPreferences?: RecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportEc2InstanceRecommendationsRequestSchema: Schema<ExportEc2InstanceRecommendationsRequest> =
  s.object<ExportEc2InstanceRecommendationsRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      fieldsToExport: s.optional(
        s.array(s.lazy(() => fieldsToExportExportEc2InstanceRecommendationsRequestSchema)),
      ),
      s3DestinationConfig: s3DestinationConfigSchema,
      fileFormat: s.optional(s.lazy(() => fileFormatSchema)),
      includeMemberAccounts: s.optional(s.boolean()),
      recommendationPreferences: s.optional(s.lazy(() => recommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
