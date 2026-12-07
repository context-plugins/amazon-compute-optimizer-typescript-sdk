import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type ExternalMetricStatus = {
  /** The status code for Compute Optimizer's integration with an external metrics provider. */
  statusCode?: StatusCode;
  /** The reason for Compute Optimizer's integration status with your external metric provider. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalMetricStatusSchema: Schema<ExternalMetricStatus> = s.object<ExternalMetricStatus>(
  {
    statusCode: s.optional(s.lazy(() => statusCodeSchema)),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
