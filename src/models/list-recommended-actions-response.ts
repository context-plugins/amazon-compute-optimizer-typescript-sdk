import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendedActionSchema, type RecommendedAction } from "./recommended-action.js";

export type ListRecommendedActionsResponse = {
  /** The list of recommended actions that match the specified criteria. */
  recommendedActions?: RecommendedAction[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendedActionsResponseSchema: Schema<ListRecommendedActionsResponse> =
  s.object<ListRecommendedActionsResponse>(
    {
      recommendedActions: s.optional(s.array(s.lazy(() => recommendedActionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
