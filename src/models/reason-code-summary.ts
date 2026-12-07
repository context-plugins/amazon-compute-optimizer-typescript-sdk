import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameReasonCodeSummarySchema, type NameReasonCodeSummary } from "./name-reason-code-summary.js";

export type ReasonCodeSummary = {
  /** The name of the finding reason code. */
  name?: NameReasonCodeSummary;
  /** The value of the finding reason code summary. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reasonCodeSummarySchema: Schema<ReasonCodeSummary> = s.object<ReasonCodeSummary>(
  {
    name: s.optional(s.lazy(() => nameReasonCodeSummarySchema)),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
