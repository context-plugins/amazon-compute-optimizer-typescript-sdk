import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./aco-automation-estimated-monthly-savings.js";
import { stepStatusSchema, type StepStatus } from "./step-status.js";
import { stepTypeSchema, type StepType } from "./step-type.js";

export type AutomationEventStep = {
  /** The ID of the automation event this step belongs to. */
  eventId?: string;
  /** The unique identifier for this step. */
  stepId?: string;
  /** The type of step. */
  stepType?: StepType;
  /** The current status of the step. */
  stepStatus?: StepStatus;
  /** The unique identifier of the resource being acted upon in this step. */
  resourceId?: string;
  /** The timestamp when this automation event step started execution. */
  startTimestamp?: string;
  /** The timestamp when this automation event step completed execution. */
  completedTimestamp?: string;
  estimatedMonthlySavings?: AcoAutomationEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationEventStepSchema: Schema<AutomationEventStep> = s.object<AutomationEventStep>(
  {
    eventId: s.optional(s.string()),
    stepId: s.optional(s.string()),
    stepType: s.optional(s.lazy(() => stepTypeSchema)),
    stepStatus: s.optional(s.lazy(() => stepStatusSchema)),
    resourceId: s.optional(s.string()),
    startTimestamp: s.optional(s.string()),
    completedTimestamp: s.optional(s.string()),
    estimatedMonthlySavings: s.optional(s.lazy(() => acoAutomationEstimatedMonthlySavingsSchema)),
  },
  { additionalProperties: s.json() },
);
