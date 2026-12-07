import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsServiceRecommendationFilterSchema,
  type EcsServiceRecommendationFilter,
} from "./ecs-service-recommendation-filter.js";
import {
  fieldsToExportExportEcsServiceRecommendationsRequestSchema,
  type FieldsToExportExportEcsServiceRecommendationsRequest,
} from "./fields-to-export-export-ecs-service-recommendations-request.js";
import {
  fileFormatExportEcsServiceRecommendationsRequestSchema,
  type FileFormatExportEcsServiceRecommendationsRequest,
} from "./file-format-export-ecs-service-recommendations-request.js";
import { s3DestinationConfigSchema, type S3DestinationConfig } from "./s3-destination-config.js";

export type ExportEcsServiceRecommendationsRequest = {
  /**
   * The Amazon Web Services account IDs for the export Amazon ECS service recommendations. If your
   * account is the management account or the delegated administrator of an organization, use this
   * parameter to specify the member account you want to export recommendations to. This parameter
   * can't be specified together with the include member accounts parameter. The parameters are
   * mutually exclusive. If this parameter or the include member accounts parameter is omitted, the
   * recommendations for member accounts aren't included in the export. You can specify multiple
   * account IDs per request.
   */
  accountIds?: string[];
  /**
   * An array of objects to specify a filter that exports a more specific set of Amazon ECS service
   * recommendations.
   */
  filters?: EcsServiceRecommendationFilter[];
  /**
   * The recommendations data to include in the export file. For more information about the fields
   * that can be exported, see Exported files in the Compute Optimizer User Guide.
   */
  fieldsToExport?: FieldsToExportExportEcsServiceRecommendationsRequest[];
  s3DestinationConfig: S3DestinationConfig;
  /**
   * The format of the export file. The CSV file is the only export file format currently supported.
   */
  fileFormat?: FileFormatExportEcsServiceRecommendationsRequest;
  /**
   * If your account is the management account or the delegated administrator of an organization,
   * this parameter indicates whether to include recommendations for resources in all member
   * accounts of the organization. The member accounts must also be opted in to Compute Optimizer,
   * and trusted access for Compute Optimizer must be enabled in the organization account. For more
   * information, see Compute Optimizer and Amazon Web Services Organizations trusted access in the
   * Compute Optimizer User Guide. If this parameter is omitted, recommendations for member accounts
   * of the organization aren't included in
   */
  includeMemberAccounts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportEcsServiceRecommendationsRequestSchema: Schema<ExportEcsServiceRecommendationsRequest> =
  s.object<ExportEcsServiceRecommendationsRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => ecsServiceRecommendationFilterSchema))),
      fieldsToExport: s.optional(
        s.array(s.lazy(() => fieldsToExportExportEcsServiceRecommendationsRequestSchema)),
      ),
      s3DestinationConfig: s3DestinationConfigSchema,
      fileFormat: s.optional(s.lazy(() => fileFormatExportEcsServiceRecommendationsRequestSchema)),
      includeMemberAccounts: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
