import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { headroomSchema, type Headroom } from "./headroom.js";
import { thresholdSchema, type Threshold } from "./threshold.js";

export type CustomizableMetricParameters = {
  /**
   * The threshold value used for the specified metric parameter. You can only specify the threshold
   * value for CPU utilization.
   */
  threshold?: Threshold;
  /**
   * The headroom value in percentage used for the specified metric parameter. The following lists
   * the valid values for CPU and memory utilization. CPU utilization: PERCENT_30 | PERCENT_20 |
   * PERCENT_0 Memory utilization: PERCENT_30 | PERCENT_20 | PERCENT_10
   */
  headroom?: Headroom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customizableMetricParametersSchema: Schema<CustomizableMetricParameters> =
  s.object<CustomizableMetricParameters>(
    {
      threshold: s.optional(s.lazy(() => thresholdSchema)),
      headroom: s.optional(s.lazy(() => headroomSchema)),
    },
    { additionalProperties: s.json() },
  );
