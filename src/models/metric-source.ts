import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { providerSchema, type Provider } from "./provider.js";

export type MetricSource = {
  /** The name of the metric source provider. */
  provider?: Provider;
  /** The ARN of the metric source provider. */
  providerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSourceSchema: Schema<MetricSource> = s.object<MetricSource>(
  {
    provider: s.optional(s.lazy(() => providerSchema)),
    providerArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
