import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcoAutomationThrottlingException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acoAutomationThrottlingExceptionSchema: Schema<AcoAutomationThrottlingException> =
  s.object<AcoAutomationThrottlingException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
