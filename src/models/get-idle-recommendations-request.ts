import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idleRecommendationFilterSchema,
  type IdleRecommendationFilter,
} from "./idle-recommendation-filter.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type GetIdleRecommendationsRequest = {
  /** The ARN that identifies the idle resource. */
  resourceArns?: string[];
  /** The token to advance to the next page of idle resource recommendations. */
  nextToken?: string;
  /**
   * The maximum number of idle resource recommendations to return with a single request. To
   * retrieve the remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of idle resource
   * recommendations.
   */
  filters?: IdleRecommendationFilter[];
  /**
   * Return the idle resource recommendations to the specified Amazon Web Services account IDs. If
   * your account is the management account or the delegated administrator of an organization, use
   * this parameter to return the idle resource recommendations to specific member accounts. You can
   * only specify one account ID per request.
   */
  accountIds?: string[];
  orderBy?: OrderBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdleRecommendationsRequestSchema: Schema<GetIdleRecommendationsRequest> =
  s.object<GetIdleRecommendationsRequest>(
    {
      resourceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => idleRecommendationFilterSchema))),
      accountIds: s.optional(s.array(s.string())),
      orderBy: s.optional(s.lazy(() => orderBySchema)),
    },
    { additionalProperties: s.json() },
  );
