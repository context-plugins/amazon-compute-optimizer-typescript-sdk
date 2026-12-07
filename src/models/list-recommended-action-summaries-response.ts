import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendedActionSummarySchema,
  type RecommendedActionSummary,
} from "./recommended-action-summary.js";

export type ListRecommendedActionSummariesResponse = {
  /** The summary of recommended actions that match the specified criteria. */
  recommendedActionSummaries?: RecommendedActionSummary[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendedActionSummariesResponseSchema: Schema<ListRecommendedActionSummariesResponse> =
  s.object<ListRecommendedActionSummariesResponse>(
    {
      recommendedActionSummaries: s.optional(s.array(s.lazy(() => recommendedActionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
