import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEcsServiceRecommendationFilterSchema,
  type NameEcsServiceRecommendationFilter,
} from "./name-ecs-service-recommendation-filter.js";

export type EcsServiceRecommendationFilter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification. Specify FindingReasonCode to return recommendations with a specific finding
   * reason code. You can filter your Amazon ECS service recommendations by tag:key and tag-key
   * tags. A tag:key is a key and value combination of a tag assigned to your Amazon ECS service
   * recommendations. Use the tag key in the filter name and the tag value as the filter value. For
   * example, to find all Amazon ECS service recommendations that have a tag with the key of Owner
   * and the value of TeamA, specify tag:Owner for
   */
  name?: NameEcsServiceRecommendationFilter;
  /**
   * The value of the filter. The valid values for this parameter are as follows: If you specify the
   * name parameter as Finding, specify Optimized, Underprovisioned, or Overprovisioned. If you
   * specify the name parameter as FindingReasonCode, specify CPUUnderprovisioned,
   * CPUOverprovisioned, MemoryUnderprovisioned, or MemoryOverprovisioned.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceRecommendationFilterSchema: Schema<EcsServiceRecommendationFilter> =
  s.object<EcsServiceRecommendationFilter>(
    {
      name: s.optional(s.lazy(() => nameEcsServiceRecommendationFilterSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
