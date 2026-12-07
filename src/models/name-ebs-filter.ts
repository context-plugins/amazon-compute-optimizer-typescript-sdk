import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Finding to return recommendations with a specific finding
 * classification (for example, NotOptimized). You can filter your Amazon EBS volume recommendations
 * by tag:key and tag-key tags. A tag:key is a key and value combination of a tag assigned to your
 * Amazon EBS volume recommendations. Use the tag key in the filter name and the tag value as the
 * filter value. For example, to find all Amazon EBS volume recommendations that have a tag with the
 * key of Owner and the value of TeamA, specify tag:Owner for the filter name and TeamA for the
 * filter value. A tag-key is the
 */
export const NameEbsFilter = {
  Finding: "Finding",
} as const;
export type NameEbsFilter = (typeof NameEbsFilter)[keyof typeof NameEbsFilter] | (string & {});

export const nameEbsFilterSchema: EnumSchema<NameEbsFilter> = s.enumOf<NameEbsFilter>(NameEbsFilter);
