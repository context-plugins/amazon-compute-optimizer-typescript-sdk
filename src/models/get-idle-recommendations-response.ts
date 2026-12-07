import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idleRecommendationErrorSchema, type IdleRecommendationError } from "./idle-recommendation-error.js";
import { idleRecommendationSchema, type IdleRecommendation } from "./idle-recommendation.js";

export type GetIdleRecommendationsResponse = {
  /** The token to advance to the next page of idle resource recommendations. */
  nextToken?: string;
  /** An array of objects that describe the idle resource recommendations. */
  idleRecommendations?: IdleRecommendation[];
  /** An array of objects that describe errors of the request. */
  errors?: IdleRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdleRecommendationsResponseSchema: Schema<GetIdleRecommendationsResponse> =
  s.object<GetIdleRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      idleRecommendations: s.optional(s.array(s.lazy(() => idleRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => idleRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
