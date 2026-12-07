import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameIdleSummarySchema, type NameIdleSummary } from "./name-idle-summary.js";

export type IdleSummary = {
  /** The name of the finding group for the idle resources. */
  name?: NameIdleSummary;
  /** The count of idle resources in the finding group. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idleSummarySchema: Schema<IdleSummary> = s.object<IdleSummary>(
  {
    name: s.optional(s.lazy(() => nameIdleSummarySchema)),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
