import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type DoubleCriteriaCondition = {
  /** The comparison operator used to evaluate the attribute against the specified values. */
  comparison?: Comparison;
  /** The list of double values to compare against using the specified comparison operator. */
  values?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const doubleCriteriaConditionSchema: Schema<DoubleCriteriaCondition> =
  s.object<DoubleCriteriaCondition>(
    {
      comparison: s.optional(s.lazy(() => comparisonSchema)),
      values: s.optional(s.array(s.float64())),
    },
    { additionalProperties: s.json() },
  );
