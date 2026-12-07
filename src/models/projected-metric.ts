import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameProjectedMetricSchema, type NameProjectedMetric } from "./name-projected-metric.js";

export type ProjectedMetric = {
  /**
   * The name of the projected utilization metric. The following projected utilization metrics are
   * returned: Cpu - The projected percentage of allocated EC2 compute units that would be in use on
   * the recommendation option had you used that resource during the analyzed period. This metric
   * identifies the processing power required to run an application on the recommendation option.
   * Depending on the instance type, tools in your operating system can show a lower percentage than
   * CloudWatch when the instance is not allocated a full processor core. Memory - The percentage of
   * memory that would be in use on t
   */
  name?: NameProjectedMetric;
  /** The timestamps of the projected utilization metric. */
  timestamps?: Date[];
  /** The values of the projected utilization metrics. */
  values?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectedMetricSchema: Schema<ProjectedMetric> = s.object<ProjectedMetric>(
  {
    name: s.optional(s.lazy(() => nameProjectedMetricSchema)),
    timestamps: s.optional(s.array(s.dateTime())),
    values: s.optional(s.array(s.float64())),
  },
  { additionalProperties: s.json() },
);
