import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameEbsFilterSchema, type NameEbsFilter } from "./name-ebs-filter.js";

export type EbsFilter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification (for example, NotOptimized). You can filter your Amazon EBS volume
   * recommendations by tag:key and tag-key tags. A tag:key is a key and value combination of a tag
   * assigned to your Amazon EBS volume recommendations. Use the tag key in the filter name and the
   * tag value as the filter value. For example, to find all Amazon EBS volume recommendations that
   * have a tag with the key of Owner and the value of TeamA, specify tag:Owner for the filter name
   * and TeamA for the filter value. A tag-key is the
   */
  name?: NameEbsFilter;
  /** The value of the filter. The valid values are Optimized, or NotOptimized. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsFilterSchema: Schema<EbsFilter> = s.object<EbsFilter>(
  {
    name: s.optional(s.lazy(() => nameEbsFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
