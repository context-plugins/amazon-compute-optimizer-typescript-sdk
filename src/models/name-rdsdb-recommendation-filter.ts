import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Finding to return recommendations with a specific finding
 * classification. You can filter your DB instance recommendations by tag:key and tag-key tags. A
 * tag:key is a key and value combination of a tag assigned to your DB instance recommendations. Use
 * the tag key in the filter name and the tag value as the filter value. For example, to find all DB
 * instance recommendations that have a tag with the key of Owner and the value of TeamA, specify
 * tag:Owner for the filter name and TeamA for the filter value. A tag-key is the key of a tag
 * assigned to your DB instance rec
 */
export const NameRdsdbRecommendationFilter = {
  InstanceFinding: "InstanceFinding",
  InstanceFindingReasonCode: "InstanceFindingReasonCode",
  StorageFinding: "StorageFinding",
  StorageFindingReasonCode: "StorageFindingReasonCode",
  Idle: "Idle",
} as const;
export type NameRdsdbRecommendationFilter =
  | (typeof NameRdsdbRecommendationFilter)[keyof typeof NameRdsdbRecommendationFilter]
  | (string & {});

export const nameRdsdbRecommendationFilterSchema: EnumSchema<NameRdsdbRecommendationFilter> =
  s.enumOf<NameRdsdbRecommendationFilter>(NameRdsdbRecommendationFilter);
