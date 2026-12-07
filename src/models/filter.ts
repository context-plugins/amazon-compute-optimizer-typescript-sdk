import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameFilterSchema, type NameFilter } from "./name-filter.js";

export type Filter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification. For example, Underprovisioned. Specify RecommendationSourceType to return
   * recommendations of a specific resource type. For example, Ec2Instance. Specify
   * FindingReasonCodes to return recommendations with a specific finding reason code. For example,
   * CPUUnderprovisioned. Specify InferredWorkloadTypes to return recommendations of a specific
   * inferred workload. For example, Redis. You can filter your EC2 instance recommendations by
   * tag:key and tag-key tags. A tag:key is a key and value combinati
   */
  name?: NameFilter;
  /**
   * The value of the filter. The valid values for this parameter are as follows, depending on what
   * you specify for the name parameter and the resource type that you wish to filter results for:
   * Specify Optimized or NotOptimized if you specify the name parameter as Finding and you want to
   * filter results for Auto Scaling groups. Specify Underprovisioned, Overprovisioned, or Optimized
   * if you specify the name parameter as Finding and you want to filter results for EC2 instances.
   * Specify Ec2Instance or AutoScalingGroup if you specify the name parameter as
   * RecommendationSourceType. Specify one of the fol
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    name: s.optional(s.lazy(() => nameFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
