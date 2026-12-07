import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeIdleRecommendationErrorSchema,
  type ResourceTypeIdleRecommendationError,
} from "./resource-type-idle-recommendation-error.js";

export type IdleRecommendationError = {
  /** The ID of the error. */
  identifier?: string;
  /** The error code. */
  code?: string;
  /** The error message. */
  message?: string;
  /** The type of resource associated with the error. */
  resourceType?: ResourceTypeIdleRecommendationError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleRecommendationErrorSchema: Schema<IdleRecommendationError> =
  s.object<IdleRecommendationError>(
    {
      identifier: s.optional(s.string()),
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeIdleRecommendationErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
