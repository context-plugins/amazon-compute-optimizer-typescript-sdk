import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRecommendationError = {
  /** The ID of the error. */
  identifier?: string;
  /** The error code. */
  code?: string;
  /** The message, or reason, for the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationErrorSchema: Schema<GetRecommendationError> = s.object<GetRecommendationError>(
  {
    identifier: s.optional(s.string()),
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
