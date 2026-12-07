import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationPreferencesDetailSchema,
  type RecommendationPreferencesDetail,
} from "./recommendation-preferences-detail.js";

export type GetRecommendationPreferencesResponse = {
  /**
   * The token to use to advance to the next page of recommendation preferences. This value is null
   * when there are no more pages of recommendation preferences to return.
   */
  nextToken?: string;
  /** An array of objects that describe recommendation preferences. */
  recommendationPreferencesDetails?: RecommendationPreferencesDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationPreferencesResponseSchema: Schema<GetRecommendationPreferencesResponse> =
  s.object<GetRecommendationPreferencesResponse>(
    {
      nextToken: s.optional(s.string()),
      recommendationPreferencesDetails: s.optional(
        s.array(s.lazy(() => recommendationPreferencesDetailSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
