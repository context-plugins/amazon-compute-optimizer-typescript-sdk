import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationSourceTypeSchema,
  type RecommendationSourceType,
} from "./recommendation-source-type.js";

export type RecommendationSource = {
  /** The Amazon Resource Name (ARN) of the recommendation source. */
  recommendationSourceArn?: string;
  /** The resource type of the recommendation source. */
  recommendationSourceType?: RecommendationSourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSourceSchema: Schema<RecommendationSource> = s.object<RecommendationSource>(
  {
    recommendationSourceArn: s.optional(s.string()),
    recommendationSourceType: s.optional(s.lazy(() => recommendationSourceTypeSchema)),
  },
  { additionalProperties: s.json() },
);
