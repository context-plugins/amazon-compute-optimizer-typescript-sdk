import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsServiceRecommendationSchema,
  type EcsServiceRecommendation,
} from "./ecs-service-recommendation.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";

export type GetEcsServiceRecommendationsResponse = {
  /** The token to advance to the next page of Amazon ECS service recommendations. */
  nextToken?: string;
  /** An array of objects that describe the Amazon ECS service recommendations. */
  ecsServiceRecommendations?: EcsServiceRecommendation[];
  /** An array of objects that describe errors of the request. */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEcsServiceRecommendationsResponseSchema: Schema<GetEcsServiceRecommendationsResponse> =
  s.object<GetEcsServiceRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      ecsServiceRecommendations: s.optional(s.array(s.lazy(() => ecsServiceRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
