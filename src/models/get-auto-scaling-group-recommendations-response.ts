import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingGroupRecommendationSchema,
  type AutoScalingGroupRecommendation,
} from "./auto-scaling-group-recommendation.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";

export type GetAutoScalingGroupRecommendationsResponse = {
  /**
   * The token to use to advance to the next page of Auto Scaling group recommendations. This value
   * is null when there are no more pages of Auto Scaling group recommendations to return.
   */
  nextToken?: string;
  /** An array of objects that describe Auto Scaling group recommendations. */
  autoScalingGroupRecommendations?: AutoScalingGroupRecommendation[];
  /**
   * An array of objects that describe errors of the request. For example, an error is returned if
   * you request recommendations for an unsupported Auto Scaling group.
   */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoScalingGroupRecommendationsResponseSchema: Schema<GetAutoScalingGroupRecommendationsResponse> =
  s.object<GetAutoScalingGroupRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      autoScalingGroupRecommendations: s.optional(
        s.array(s.lazy(() => autoScalingGroupRecommendationSchema)),
      ),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
