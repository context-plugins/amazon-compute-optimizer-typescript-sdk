import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameEcsServiceProjectedMetricSchema,
  type NameEcsServiceProjectedMetric,
} from "./name-ecs-service-projected-metric.js";

export type EcsServiceProjectedMetric = {
  /**
   * The name of the projected metric. The following metrics are available: Cpu — The percentage of
   * allocated compute units that are currently in use on the service tasks. Memory — The percentage
   * of memory that's currently in use on the service tasks.
   */
  name?: NameEcsServiceProjectedMetric;
  /** The timestamps of the projected metric. */
  timestamps?: Date[];
  /** The upper bound values for the projected metric. */
  upperBoundValues?: number[];
  /** The lower bound values for the projected metric. */
  lowerBoundValues?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceProjectedMetricSchema: Schema<EcsServiceProjectedMetric> =
  s.object<EcsServiceProjectedMetric>(
    {
      name: s.optional(s.lazy(() => nameEcsServiceProjectedMetricSchema)),
      timestamps: s.optional(s.array(s.dateTime())),
      upperBoundValues: s.optional(s.array(s.float64())),
      lowerBoundValues: s.optional(s.array(s.float64())),
    },
    { additionalProperties: s.json() },
  );
