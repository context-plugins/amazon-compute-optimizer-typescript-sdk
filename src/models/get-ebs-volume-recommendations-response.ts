import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";
import { volumeRecommendationSchema, type VolumeRecommendation } from "./volume-recommendation.js";

export type GetEbsVolumeRecommendationsResponse = {
  /**
   * The token to use to advance to the next page of volume recommendations. This value is null when
   * there are no more pages of volume recommendations to return.
   */
  nextToken?: string;
  /** An array of objects that describe volume recommendations. */
  volumeRecommendations?: VolumeRecommendation[];
  /**
   * An array of objects that describe errors of the request. For example, an error is returned if
   * you request recommendations for an unsupported volume.
   */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEbsVolumeRecommendationsResponseSchema: Schema<GetEbsVolumeRecommendationsResponse> =
  s.object<GetEbsVolumeRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      volumeRecommendations: s.optional(s.array(s.lazy(() => volumeRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
