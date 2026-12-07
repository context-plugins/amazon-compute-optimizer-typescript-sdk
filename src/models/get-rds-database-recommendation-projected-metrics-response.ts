import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDatabaseRecommendedOptionProjectedMetricSchema,
  type RdsDatabaseRecommendedOptionProjectedMetric,
} from "./rds-database-recommended-option-projected-metric.js";

export type GetRdsDatabaseRecommendationProjectedMetricsResponse = {
  /** An array of objects that describes the projected metrics. */
  recommendedOptionProjectedMetrics?: RdsDatabaseRecommendedOptionProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRdsDatabaseRecommendationProjectedMetricsResponseSchema: Schema<GetRdsDatabaseRecommendationProjectedMetricsResponse> =
  s.object<GetRdsDatabaseRecommendationProjectedMetricsResponse>(
    {
      recommendedOptionProjectedMetrics: s.optional(
        s.array(s.lazy(() => rdsDatabaseRecommendedOptionProjectedMetricSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
