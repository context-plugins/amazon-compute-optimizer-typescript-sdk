import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDatabaseProjectedMetricSchema,
  type RdsDatabaseProjectedMetric,
} from "./rds-database-projected-metric.js";

export type RdsDatabaseRecommendedOptionProjectedMetric = {
  /** The recommended DB instance class for the Amazon Aurora or RDS database. */
  recommendedDbInstanceClass?: string;
  /** The rank identifier of the Amazon Aurora or RDS DB instance recommendation option. */
  rank?: number;
  /** An array of objects that describe the projected metric. */
  projectedMetrics?: RdsDatabaseProjectedMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDatabaseRecommendedOptionProjectedMetricSchema: Schema<RdsDatabaseRecommendedOptionProjectedMetric> =
  s.object<RdsDatabaseRecommendedOptionProjectedMetric>(
    {
      recommendedDbInstanceClass: s.optional(s.string()),
      rank: s.optional(s.int()),
      projectedMetrics: s.optional(s.array(s.lazy(() => rdsDatabaseProjectedMetricSchema))),
      _keysMap: {
        recommendedDbInstanceClass: "recommendedDBInstanceClass",
      },
    },
    { additionalProperties: s.json() },
  );
