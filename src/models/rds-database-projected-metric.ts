import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameRdsDatabaseProjectedMetricSchema,
  type NameRdsDatabaseProjectedMetric,
} from "./name-rds-database-projected-metric.js";

export type RdsDatabaseProjectedMetric = {
  /** The name of the projected metric. */
  name?: NameRdsDatabaseProjectedMetric;
  /** The timestamps of the projected metric. */
  timestamps?: Date[];
  /** The values for the projected metric. */
  values?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDatabaseProjectedMetricSchema: Schema<RdsDatabaseProjectedMetric> =
  s.object<RdsDatabaseProjectedMetric>(
    {
      name: s.optional(s.lazy(() => nameRdsDatabaseProjectedMetricSchema)),
      timestamps: s.optional(s.array(s.dateTime())),
      values: s.optional(s.array(s.float64())),
    },
    { additionalProperties: s.json() },
  );
