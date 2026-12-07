import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectedMetricSchema, type ProjectedMetric } from "./projected-metric.js";

export type RecommendedOptionProjectedMetric = {
  /** The recommended instance type. */
  recommendedInstanceType?: string;
  /**
   * The rank of the recommendation option projected metric. The top recommendation option is ranked
   * as 1. The projected metric rank correlates to the recommendation option rank. For example, the
   * projected metric ranked as 1 is related to the recommendation option that is also ranked as 1
   * in the same response.
   */
  rank?: number;
  /** An array of objects that describe a projected utilization metric. */
  projectedMetrics?: ProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedOptionProjectedMetricSchema: Schema<RecommendedOptionProjectedMetric> =
  s.object<RecommendedOptionProjectedMetric>(
    {
      recommendedInstanceType: s.optional(s.string()),
      rank: s.optional(s.int()),
      projectedMetrics: s.optional(s.array(s.lazy(() => projectedMetricSchema))),
    },
    { additionalProperties: s.json() },
  );
