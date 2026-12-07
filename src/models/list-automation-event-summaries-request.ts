import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationEventFilterSchema, type AutomationEventFilter } from "./automation-event-filter.js";

export type ListAutomationEventSummariesRequest = {
  /** The filters to apply to the list of automation event summaries. */
  filters?: AutomationEventFilter[];
  /**
   * The start date for filtering automation event summaries, inclusive. Events created on or after
   * this date will be included.
   */
  startDateInclusive?: string;
  /**
   * The end date for filtering automation event summaries, exclusive. Events created before this
   * date will be included.
   */
  endDateExclusive?: string;
  /**
   * The maximum number of automation event summaries to return in a single response. Valid range is
   * 1-1000.
   */
  maxResults?: number;
  /**
   * A token used for pagination to retrieve the next set of results when the response is truncated.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationEventSummariesRequestSchema: Schema<ListAutomationEventSummariesRequest> =
  s.object<ListAutomationEventSummariesRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => automationEventFilterSchema))),
      startDateInclusive: s.optional(s.string()),
      endDateExclusive: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
