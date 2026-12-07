import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendedOptionProjectedMetricSchema,
  type RecommendedOptionProjectedMetric,
} from "./recommended-option-projected-metric.js";

export type GetEc2RecommendationProjectedMetricsResponse = {
  /** An array of objects that describes projected metrics. */
  recommendedOptionProjectedMetrics?: RecommendedOptionProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEc2RecommendationProjectedMetricsResponseSchema: Schema<GetEc2RecommendationProjectedMetricsResponse> =
  s.object<GetEc2RecommendationProjectedMetricsResponse>(
    {
      recommendedOptionProjectedMetrics: s.optional(
        s.array(s.lazy(() => recommendedOptionProjectedMetricSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
