import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customizableMetricParametersSchema,
  type CustomizableMetricParameters,
} from "./customizable-metric-parameters.js";
import { metricNameSchema, type MetricName } from "./metric-name.js";

export type UtilizationPreference = {
  /** The name of the resource utilization metric name to customize. */
  metricName?: MetricName;
  metricParameters?: CustomizableMetricParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const utilizationPreferenceSchema: Schema<UtilizationPreference> = s.object<UtilizationPreference>(
  {
    metricName: s.optional(s.lazy(() => metricNameSchema)),
    metricParameters: s.optional(s.lazy(() => customizableMetricParametersSchema)),
  },
  { additionalProperties: s.json() },
);
