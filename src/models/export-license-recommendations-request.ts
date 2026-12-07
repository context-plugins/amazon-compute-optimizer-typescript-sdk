import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldsToExportExportLicenseRecommendationsRequestSchema,
  type FieldsToExportExportLicenseRecommendationsRequest,
} from "./fields-to-export-export-license-recommendations-request.js";
import {
  fileFormatExportLicenseRecommendationsRequestSchema,
  type FileFormatExportLicenseRecommendationsRequest,
} from "./file-format-export-license-recommendations-request.js";
import {
  licenseRecommendationFilterSchema,
  type LicenseRecommendationFilter,
} from "./license-recommendation-filter.js";
import { s3DestinationConfigSchema, type S3DestinationConfig } from "./s3-destination-config.js";

export type ExportLicenseRecommendationsRequest = {
  /**
   * The IDs of the Amazon Web Services accounts for which to export license recommendations. If
   * your account is the management account of an organization, use this parameter to specify the
   * member account for which you want to export recommendations. This parameter can't be specified
   * together with the include member accounts parameter. The parameters are mutually exclusive. If
   * this parameter is omitted, recommendations for member accounts aren't included in the export.
   * You can specify multiple account IDs per request.
   */
  accountIds?: string[];
  /**
   * An array of objects to specify a filter that exports a more specific set of license
   * recommendations.
   */
  filters?: LicenseRecommendationFilter[];
  /**
   * The recommendations data to include in the export file. For more information about the fields
   * that can be exported, see Exported files in the Compute Optimizer User Guide.
   */
  fieldsToExport?: FieldsToExportExportLicenseRecommendationsRequest[];
  s3DestinationConfig: S3DestinationConfig;
  /** The format of the export file. A CSV file is the only export format currently supported. */
  fileFormat?: FileFormatExportLicenseRecommendationsRequest;
  /**
   * Indicates whether to include recommendations for resources in all member accounts of the
   * organization if your account is the management account of an organization. The member accounts
   * must also be opted in to Compute Optimizer, and trusted access for Compute Optimizer must be
   * enabled in the organization account. For more information, see Compute Optimizer and Amazon Web
   * Services Organizations trusted access in the Compute Optimizer User Guide. If this parameter is
   * omitted, recommendations for member accounts of the organization aren't included in the export
   * file . This parameter cannot be spec
   */
  includeMemberAccounts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportLicenseRecommendationsRequestSchema: Schema<ExportLicenseRecommendationsRequest> =
  s.object<ExportLicenseRecommendationsRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => licenseRecommendationFilterSchema))),
      fieldsToExport: s.optional(
        s.array(s.lazy(() => fieldsToExportExportLicenseRecommendationsRequestSchema)),
      ),
      s3DestinationConfig: s3DestinationConfigSchema,
      fileFormat: s.optional(s.lazy(() => fileFormatExportLicenseRecommendationsRequestSchema)),
      includeMemberAccounts: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
