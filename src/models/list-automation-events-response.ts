import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationEventSchema, type AutomationEvent } from "./automation-event.js";

export type ListAutomationEventsResponse = {
  /** The list of automation events that match the specified criteria. */
  automationEvents?: AutomationEvent[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationEventsResponseSchema: Schema<ListAutomationEventsResponse> =
  s.object<ListAutomationEventsResponse>(
    {
      automationEvents: s.optional(s.array(s.lazy(() => automationEventSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
