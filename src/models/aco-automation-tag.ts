import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcoAutomationTag = {
  /** The tag key, which can be up to 128 characters long. */
  key: string;
  /** The tag value, which can be up to 256 characters long. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acoAutomationTagSchema: Schema<AcoAutomationTag> = s.object<AcoAutomationTag>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
