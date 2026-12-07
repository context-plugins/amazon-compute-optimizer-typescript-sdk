import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutomationEventRequest = {
  /** The ID of the automation event to retrieve. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomationEventRequestSchema: Schema<GetAutomationEventRequest> =
  s.object<GetAutomationEventRequest>(
    {
      eventId: s.string(),
    },
    { additionalProperties: s.json() },
  );
