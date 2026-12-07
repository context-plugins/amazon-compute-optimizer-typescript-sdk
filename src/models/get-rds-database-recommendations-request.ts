import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsdbRecommendationFilterSchema,
  type RdsdbRecommendationFilter,
} from "./rdsdb-recommendation-filter.js";
import {
  recommendationPreferencesSchema,
  type RecommendationPreferences,
} from "./recommendation-preferences.js";

export type GetRdsDatabaseRecommendationsRequest = {
  /**
   * The ARN that identifies the Amazon Aurora or RDS database. The following is the format of the
   * ARN: arn:aws:rds:{region}:{accountId}:db:{resourceName} The following is the format of a DB
   * Cluster ARN: arn:aws:rds:{region}:{accountId}:cluster:{resourceName}
   */
  resourceArns?: string[];
  /** The token to advance to the next page of Amazon Aurora and RDS database recommendations. */
  nextToken?: string;
  /**
   * The maximum number of Amazon Aurora and RDS database recommendations to return with a single
   * request. To retrieve the remaining results, make another request with the returned nextToken
   * value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of Amazon Aurora and
   * RDS database recommendations.
   */
  filters?: RdsdbRecommendationFilter[];
  /**
   * Return the Amazon Aurora and RDS database recommendations to the specified Amazon Web Services
   * account IDs. If your account is the management account or the delegated administrator of an
   * organization, use this parameter to return the Amazon Aurora and RDS database recommendations
   * to specific member accounts. You can only specify one account ID per request.
   */
  accountIds?: string[];
  recommendationPreferences?: RecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRdsDatabaseRecommendationsRequestSchema: Schema<GetRdsDatabaseRecommendationsRequest> =
  s.object<GetRdsDatabaseRecommendationsRequest>(
    {
      resourceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => rdsdbRecommendationFilterSchema))),
      accountIds: s.optional(s.array(s.string())),
      recommendationPreferences: s.optional(s.lazy(() => recommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
