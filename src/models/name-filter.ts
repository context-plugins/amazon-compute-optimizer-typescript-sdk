import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Finding to return recommendations with a specific finding
 * classification. For example, Underprovisioned. Specify RecommendationSourceType to return
 * recommendations of a specific resource type. For example, Ec2Instance. Specify FindingReasonCodes
 * to return recommendations with a specific finding reason code. For example, CPUUnderprovisioned.
 * Specify InferredWorkloadTypes to return recommendations of a specific inferred workload. For
 * example, Redis. You can filter your EC2 instance recommendations by tag:key and tag-key tags. A
 * tag:key is a key and value combinati
 */
export const NameFilter = {
  Finding: "Finding",
  FindingReasonCodes: "FindingReasonCodes",
  RecommendationSourceType: "RecommendationSourceType",
  InferredWorkloadTypes: "InferredWorkloadTypes",
} as const;
export type NameFilter = (typeof NameFilter)[keyof typeof NameFilter] | (string & {});

export const nameFilterSchema: EnumSchema<NameFilter> = s.enumOf<NameFilter>(NameFilter);
