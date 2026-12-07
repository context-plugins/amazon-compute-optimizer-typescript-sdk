import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAutomationEventStepsRequest = {
  /** The ID of the automation event. */
  eventId: string;
  /**
   * The maximum number of automation event steps to return in a single response. Valid range is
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

export const listAutomationEventStepsRequestSchema: Schema<ListAutomationEventStepsRequest> =
  s.object<ListAutomationEventStepsRequest>(
    {
      eventId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
