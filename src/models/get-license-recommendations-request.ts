import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  licenseRecommendationFilterSchema,
  type LicenseRecommendationFilter,
} from "./license-recommendation-filter.js";

export type GetLicenseRecommendationsRequest = {
  /**
   * The ARN that identifies the Amazon EC2 instance. The following is the format of the ARN:
   * arn:aws:ec2:region:aws_account_id:instance/instance-id
   */
  resourceArns?: string[];
  /** The token to advance to the next page of license recommendations. */
  nextToken?: string;
  /**
   * The maximum number of license recommendations to return with a single request. To retrieve the
   * remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of license
   * recommendations.
   */
  filters?: LicenseRecommendationFilter[];
  /**
   * The ID of the Amazon Web Services account for which to return license recommendations. If your
   * account is the management account of an organization, use this parameter to specify the member
   * account for which you want to return license recommendations. Only one account ID can be
   * specified per request.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseRecommendationsRequestSchema: Schema<GetLicenseRecommendationsRequest> =
  s.object<GetLicenseRecommendationsRequest>(
    {
      resourceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => licenseRecommendationFilterSchema))),
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
