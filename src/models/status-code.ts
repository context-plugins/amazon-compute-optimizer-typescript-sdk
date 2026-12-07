import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code for Compute Optimizer's integration with an external metrics provider. */
export const StatusCode = {
  NoExternalMetricSet: "NO_EXTERNAL_METRIC_SET",
  IntegrationSuccess: "INTEGRATION_SUCCESS",
  DatadogIntegrationError: "DATADOG_INTEGRATION_ERROR",
  DynatraceIntegrationError: "DYNATRACE_INTEGRATION_ERROR",
  NewrelicIntegrationError: "NEWRELIC_INTEGRATION_ERROR",
  InstanaIntegrationError: "INSTANA_INTEGRATION_ERROR",
  InsufficientDatadogMetrics: "INSUFFICIENT_DATADOG_METRICS",
  InsufficientDynatraceMetrics: "INSUFFICIENT_DYNATRACE_METRICS",
  InsufficientNewrelicMetrics: "INSUFFICIENT_NEWRELIC_METRICS",
  InsufficientInstanaMetrics: "INSUFFICIENT_INSTANA_METRICS",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
