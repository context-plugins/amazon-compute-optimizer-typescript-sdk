import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAutomationEventRequest = {
  /** The ID of the recommended action to automate. */
  recommendedActionId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAutomationEventRequestSchema: Schema<StartAutomationEventRequest> =
  s.object<StartAutomationEventRequest>(
    {
      recommendedActionId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
