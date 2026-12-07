import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./aco-automation-estimated-monthly-savings.js";

export type SummaryTotals = {
  /** The total number of automation events in this summary group. */
  automationEventCount?: number;
  estimatedMonthlySavings?: AcoAutomationEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryTotalsSchema: Schema<SummaryTotals> = s.object<SummaryTotals>(
  {
    automationEventCount: s.optional(s.int()),
    estimatedMonthlySavings: s.optional(s.lazy(() => acoAutomationEstimatedMonthlySavingsSchema)),
  },
  { additionalProperties: s.json() },
);
