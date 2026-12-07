import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendedActionFilterSchema, type RecommendedActionFilter } from "./recommended-action-filter.js";

export type ListRecommendedActionsRequest = {
  /** The filters to apply to the list of recommended actions. */
  filters?: RecommendedActionFilter[];
  /**
   * The maximum number of recommended actions to return in a single response. Valid range is
   * 1-1000.
   */
  maxResults?: number;
  /**
   * A token used for pagination to retrieve the next set of results when the response is truncated.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendedActionsRequestSchema: Schema<ListRecommendedActionsRequest> =
  s.object<ListRecommendedActionsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => recommendedActionFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
