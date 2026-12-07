import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { summaryDimensionSchema, type SummaryDimension } from "./summary-dimension.js";
import { summaryTotalsSchema, type SummaryTotals } from "./summary-totals.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type AutomationEventSummary = {
  /** The key identifier for this summary grouping. */
  key?: string;
  /** The dimensions used to group this summary, such as event status. */
  dimensions?: SummaryDimension[];
  timePeriod?: TimePeriod;
  total?: SummaryTotals;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationEventSummarySchema: Schema<AutomationEventSummary> = s.object<AutomationEventSummary>(
  {
    key: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => summaryDimensionSchema))),
    timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
    total: s.optional(s.lazy(() => summaryTotalsSchema)),
  },
  { additionalProperties: s.json() },
);
