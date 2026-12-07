import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSummarySchema, type RecommendationSummary } from "./recommendation-summary.js";

export type GetRecommendationSummariesResponse = {
  /**
   * The token to use to advance to the next page of recommendation summaries. This value is null
   * when there are no more pages of recommendation summaries to return.
   */
  nextToken?: string;
  /** An array of objects that summarize a recommendation. */
  recommendationSummaries?: RecommendationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationSummariesResponseSchema: Schema<GetRecommendationSummariesResponse> =
  s.object<GetRecommendationSummariesResponse>(
    {
      nextToken: s.optional(s.string()),
      recommendationSummaries: s.optional(s.array(s.lazy(() => recommendationSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
