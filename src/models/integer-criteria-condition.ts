import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type IntegerCriteriaCondition = {
  /** The comparison operator used to evaluate the attribute against the specified values. */
  comparison?: Comparison;
  /** The list of integer values to compare against using the specified comparison operator. */
  values?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integerCriteriaConditionSchema: Schema<IntegerCriteriaCondition> =
  s.object<IntegerCriteriaCondition>(
    {
      comparison: s.optional(s.lazy(() => comparisonSchema)),
      values: s.optional(s.array(s.int())),
    },
    { additionalProperties: s.json() },
  );
