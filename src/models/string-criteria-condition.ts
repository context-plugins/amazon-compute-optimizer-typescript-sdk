import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type StringCriteriaCondition = {
  /** The comparison operator used to evaluate the attribute against the specified values. */
  comparison?: Comparison;
  /** List of string values to compare against when applying the criteria condition. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringCriteriaConditionSchema: Schema<StringCriteriaCondition> =
  s.object<StringCriteriaCondition>(
    {
      comparison: s.optional(s.lazy(() => comparisonSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
