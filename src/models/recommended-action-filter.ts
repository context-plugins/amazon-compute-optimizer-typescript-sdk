import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendedActionFilter = {
  /** The name of the filter field to apply. */
  name: string;
  /**
   * List of filter values to match against the specified filter name. Used to narrow down
   * recommended actions based on specific criteria.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedActionFilterSchema: Schema<RecommendedActionFilter> =
  s.object<RecommendedActionFilter>(
    {
      name: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
