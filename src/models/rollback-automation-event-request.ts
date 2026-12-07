import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackAutomationEventRequest = {
  /** The ID of the automation event to roll back. */
  eventId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackAutomationEventRequestSchema: Schema<RollbackAutomationEventRequest> =
  s.object<RollbackAutomationEventRequest>(
    {
      eventId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
