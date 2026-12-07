import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSummarySchema, type NameSummary } from "./name-summary.js";
import { reasonCodeSummarySchema, type ReasonCodeSummary } from "./reason-code-summary.js";

export type Summary = {
  /** The finding classification of the recommendation. */
  name?: NameSummary;
  /** The value of the recommendation summary. */
  value?: number;
  /** An array of objects that summarize a finding reason code. */
  reasonCodeSummaries?: ReasonCodeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summarySchema: Schema<Summary> = s.object<Summary>(
  {
    name: s.optional(s.lazy(() => nameSummarySchema)),
    value: s.optional(s.float64()),
    reasonCodeSummaries: s.optional(s.array(s.lazy(() => reasonCodeSummarySchema))),
  },
  { additionalProperties: s.json() },
);
