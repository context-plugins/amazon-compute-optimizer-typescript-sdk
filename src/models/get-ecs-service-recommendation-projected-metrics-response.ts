import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsServiceRecommendedOptionProjectedMetricSchema,
  type EcsServiceRecommendedOptionProjectedMetric,
} from "./ecs-service-recommended-option-projected-metric.js";

export type GetEcsServiceRecommendationProjectedMetricsResponse = {
  /** An array of objects that describes the projected metrics. */
  recommendedOptionProjectedMetrics?: EcsServiceRecommendedOptionProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEcsServiceRecommendationProjectedMetricsResponseSchema: Schema<GetEcsServiceRecommendationProjectedMetricsResponse> =
  s.object<GetEcsServiceRecommendationProjectedMetricsResponse>(
    {
      recommendedOptionProjectedMetrics: s.optional(
        s.array(s.lazy(() => ecsServiceRecommendedOptionProjectedMetricSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
