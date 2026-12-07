import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationEventFilterSchema, type AutomationEventFilter } from "./automation-event-filter.js";

export type ListAutomationEventsRequest = {
  /** The filters to apply to the list of automation events. */
  filters?: AutomationEventFilter[];
  /** The start of the time range to query for events. */
  startTimeInclusive?: string;
  /** The end of the time range to query for events. */
  endTimeExclusive?: string;
  /** The maximum number of results to return in a single call. */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationEventsRequestSchema: Schema<ListAutomationEventsRequest> =
  s.object<ListAutomationEventsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => automationEventFilterSchema))),
      startTimeInclusive: s.optional(s.string()),
      endTimeExclusive: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
