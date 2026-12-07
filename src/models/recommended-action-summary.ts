import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendedActionTotalSchema, type RecommendedActionTotal } from "./recommended-action-total.js";

export type RecommendedActionSummary = {
  /** The grouping key used to categorize the recommended actions in this summary. */
  key: string;
  total: RecommendedActionTotal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedActionSummarySchema: Schema<RecommendedActionSummary> =
  s.object<RecommendedActionSummary>(
    {
      key: s.string(),
      total: recommendedActionTotalSchema,
    },
    { additionalProperties: s.json() },
  );
