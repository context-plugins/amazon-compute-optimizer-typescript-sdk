import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeGetRecommendationPreferencesRequestSchema,
  type ResourceTypeGetRecommendationPreferencesRequest,
} from "./resource-type-get-recommendation-preferences-request.js";
import { scopeSchema, type Scope } from "./scope.js";

export type GetRecommendationPreferencesRequest = {
  /**
   * The target resource type of the recommendation preference for which to return preferences. The
   * Ec2Instance option encompasses standalone instances and instances that are part of Auto Scaling
   * groups. The AutoScalingGroup option encompasses only instances that are part of an Auto Scaling
   * group.
   */
  resourceType: ResourceTypeGetRecommendationPreferencesRequest;
  scope?: Scope;
  /** The token to advance to the next page of recommendation preferences. */
  nextToken?: string;
  /**
   * The maximum number of recommendation preferences to return with a single request. To retrieve
   * the remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationPreferencesRequestSchema: Schema<GetRecommendationPreferencesRequest> =
  s.object<GetRecommendationPreferencesRequest>(
    {
      resourceType: resourceTypeGetRecommendationPreferencesRequestSchema,
      scope: s.optional(s.lazy(() => scopeSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
