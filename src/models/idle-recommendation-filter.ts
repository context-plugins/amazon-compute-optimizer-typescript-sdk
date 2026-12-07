import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAwsComputeOptimizerOperationsApiSchema,
  type NameAwsComputeOptimizerOperationsApi,
} from "./name-aws-compute-optimizer-operations-api.js";

export type IdleRecommendationFilter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification. You can filter your idle resource recommendations by tag:key and tag-key tags.
   * A tag:key is a key and value combination of a tag assigned to your idle resource
   * recommendations. Use the tag key in the filter name and the tag value as the filter value. For
   * example, to find all idle resource service recommendations that have a tag with the key of
   * Owner and the value of TeamA, specify tag:Owner for the filter name and TeamA for the filter
   * value. A tag-key is the key of a tag assigned to your i
   */
  name?: NameAwsComputeOptimizerOperationsApi;
  /** The value of the filter. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleRecommendationFilterSchema: Schema<IdleRecommendationFilter> =
  s.object<IdleRecommendationFilter>(
    {
      name: s.optional(s.lazy(() => nameAwsComputeOptimizerOperationsApiSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
