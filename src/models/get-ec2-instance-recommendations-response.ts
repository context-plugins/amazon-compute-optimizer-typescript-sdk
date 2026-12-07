import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";
import { instanceRecommendationSchema, type InstanceRecommendation } from "./instance-recommendation.js";

export type GetEc2InstanceRecommendationsResponse = {
  /**
   * The token to use to advance to the next page of instance recommendations. This value is null
   * when there are no more pages of instance recommendations to return.
   */
  nextToken?: string;
  /** An array of objects that describe instance recommendations. */
  instanceRecommendations?: InstanceRecommendation[];
  /**
   * An array of objects that describe errors of the request. For example, an error is returned if
   * you request recommendations for an instance of an unsupported instance family.
   */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEc2InstanceRecommendationsResponseSchema: Schema<GetEc2InstanceRecommendationsResponse> =
  s.object<GetEc2InstanceRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      instanceRecommendations: s.optional(s.array(s.lazy(() => instanceRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
