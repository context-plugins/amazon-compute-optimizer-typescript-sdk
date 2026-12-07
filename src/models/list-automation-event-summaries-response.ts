import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationEventSummarySchema, type AutomationEventSummary } from "./automation-event-summary.js";

export type ListAutomationEventSummariesResponse = {
  /** The list of automation event summaries that match the specified criteria. */
  automationEventSummaries?: AutomationEventSummary[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationEventSummariesResponseSchema: Schema<ListAutomationEventSummariesResponse> =
  s.object<ListAutomationEventSummariesResponse>(
    {
      automationEventSummaries: s.optional(s.array(s.lazy(() => automationEventSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
