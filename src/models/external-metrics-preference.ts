import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ExternalMetricsPreference = {
  /** Contains the source options for external metrics preferences. */
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalMetricsPreferenceSchema: Schema<ExternalMetricsPreference> =
  s.object<ExternalMetricsPreference>(
    {
      source: s.optional(s.lazy(() => sourceSchema)),
    },
    { additionalProperties: s.json() },
  );
