import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type ResourceTagsCriteriaCondition = {
  /** The comparison operator used to evaluate the attribute against the specified values. */
  comparison?: Comparison;
  /** The tag key to use for comparison when filtering resources. */
  key?: string;
  /** List of tag values to compare against when filtering resources. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTagsCriteriaConditionSchema: Schema<ResourceTagsCriteriaCondition> =
  s.object<ResourceTagsCriteriaCondition>(
    {
      comparison: s.optional(s.lazy(() => comparisonSchema)),
      key: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
