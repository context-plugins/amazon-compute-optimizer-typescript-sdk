import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomationEventFilter = {
  /** The name of the filter to apply. */
  name: string;
  /** The values to use for the specified filter. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationEventFilterSchema: Schema<AutomationEventFilter> = s.object<AutomationEventFilter>(
  {
    name: s.string(),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
