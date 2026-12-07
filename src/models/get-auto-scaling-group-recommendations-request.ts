import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  recommendationPreferencesSchema,
  type RecommendationPreferences,
} from "./recommendation-preferences.js";

export type GetAutoScalingGroupRecommendationsRequest = {
  /**
   * The ID of the Amazon Web Services account for which to return Auto Scaling group
   * recommendations. If your account is the management account of an organization, use this
   * parameter to specify the member account for which you want to return Auto Scaling group
   * recommendations. Only one account ID can be specified per request.
   */
  accountIds?: string[];
  /**
   * The Amazon Resource Name (ARN) of the Auto Scaling groups for which to return recommendations.
   */
  autoScalingGroupArns?: string[];
  /** The token to advance to the next page of Auto Scaling group recommendations. */
  nextToken?: string;
  /**
   * The maximum number of Auto Scaling group recommendations to return with a single request. To
   * retrieve the remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of Auto Scaling group
   * recommendations.
   */
  filters?: Filter[];
  recommendationPreferences?: RecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoScalingGroupRecommendationsRequestSchema: Schema<GetAutoScalingGroupRecommendationsRequest> =
  s.object<GetAutoScalingGroupRecommendationsRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
      autoScalingGroupArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      recommendationPreferences: s.optional(s.lazy(() => recommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
