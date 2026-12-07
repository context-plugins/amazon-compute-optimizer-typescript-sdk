import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecommendationSummariesRequest = {
  /**
   * The ID of the Amazon Web Services account for which to return recommendation summaries. If your
   * account is the management account of an organization, use this parameter to specify the member
   * account for which you want to return recommendation summaries. Only one account ID can be
   * specified per request.
   */
  accountIds?: string[];
  /** The token to advance to the next page of recommendation summaries. */
  nextToken?: string;
  /**
   * The maximum number of recommendation summaries to return with a single request. To retrieve the
   * remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationSummariesRequestSchema: Schema<GetRecommendationSummariesRequest> =
  s.object<GetRecommendationSummariesRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
