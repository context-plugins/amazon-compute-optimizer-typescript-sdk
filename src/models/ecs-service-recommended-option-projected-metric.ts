import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsServiceProjectedMetricSchema,
  type EcsServiceProjectedMetric,
} from "./ecs-service-projected-metric.js";

export type EcsServiceRecommendedOptionProjectedMetric = {
  /** The recommended CPU size for the Amazon ECS service. */
  recommendedCpuUnits?: number;
  /** The recommended memory size for the Amazon ECS service. */
  recommendedMemorySize?: number;
  /** An array of objects that describe the projected metric. */
  projectedMetrics?: EcsServiceProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceRecommendedOptionProjectedMetricSchema: Schema<EcsServiceRecommendedOptionProjectedMetric> =
  s.object<EcsServiceRecommendedOptionProjectedMetric>(
    {
      recommendedCpuUnits: s.optional(s.int()),
      recommendedMemorySize: s.optional(s.int()),
      projectedMetrics: s.optional(s.array(s.lazy(() => ecsServiceProjectedMetricSchema))),
    },
    { additionalProperties: s.json() },
  );
