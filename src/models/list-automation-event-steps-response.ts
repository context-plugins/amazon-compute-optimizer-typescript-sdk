import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationEventStepSchema, type AutomationEventStep } from "./automation-event-step.js";

export type ListAutomationEventStepsResponse = {
  /** The list of steps for the specified automation event. */
  automationEventSteps?: AutomationEventStep[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationEventStepsResponseSchema: Schema<ListAutomationEventStepsResponse> =
  s.object<ListAutomationEventStepsResponse>(
    {
      automationEventSteps: s.optional(s.array(s.lazy(() => automationEventStepSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
