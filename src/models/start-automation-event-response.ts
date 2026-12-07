import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventStatusSchema, type EventStatus } from "./event-status.js";

export type StartAutomationEventResponse = {
  /** The ID of the recommended action being automated. */
  recommendedActionId?: string;
  /** The ID of the automation event. */
  eventId?: string;
  /** The current status of the automation event. */
  eventStatus?: EventStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAutomationEventResponseSchema: Schema<StartAutomationEventResponse> =
  s.object<StartAutomationEventResponse>(
    {
      recommendedActionId: s.optional(s.string()),
      eventId: s.optional(s.string()),
      eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
