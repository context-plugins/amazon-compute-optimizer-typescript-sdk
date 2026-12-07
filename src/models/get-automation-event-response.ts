import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./aco-automation-estimated-monthly-savings.js";
import { eventStatusSchema, type EventStatus } from "./event-status.js";
import { eventTypeSchema, type EventType } from "./event-type.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type GetAutomationEventResponse = {
  /** The ID of the automation event to retrieve. */
  eventId?: string;
  /** A description of the automation event. */
  eventDescription?: string;
  /** The type of automation event. */
  eventType?: EventType;
  /** The current status of the automation event. */
  eventStatus?: EventStatus;
  /** The reason for the current event status. */
  eventStatusReason?: string;
  /** The Amazon Resource Name (ARN) of the resource affected by the automation event. */
  resourceArn?: string;
  /** The ID of the resource affected by the automation event. */
  resourceId?: string;
  /** The ID of the recommended action associated with this automation event. */
  recommendedActionId?: string;
  /** The Amazon Web Services account ID associated with the automation event. */
  accountId?: string;
  /** The Amazon Web Services Region where the automation event occurred. */
  region?: string;
  /** The ID of the automation rule that triggered this event. */
  ruleId?: string;
  /** The type of resource affected by the automation event. */
  resourceType?: ResourceType;
  /** The timestamp when the automation event was created. */
  createdTimestamp?: string;
  /** The timestamp when the automation event completed. */
  completedTimestamp?: string;
  estimatedMonthlySavings?: AcoAutomationEstimatedMonthlySavings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomationEventResponseSchema: Schema<GetAutomationEventResponse> =
  s.object<GetAutomationEventResponse>(
    {
      eventId: s.optional(s.string()),
      eventDescription: s.optional(s.string()),
      eventType: s.optional(s.lazy(() => eventTypeSchema)),
      eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
      eventStatusReason: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      recommendedActionId: s.optional(s.string()),
      accountId: s.optional(s.string()),
      region: s.optional(s.string()),
      ruleId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
      createdTimestamp: s.optional(s.string()),
      completedTimestamp: s.optional(s.string()),
      estimatedMonthlySavings: s.optional(s.lazy(() => acoAutomationEstimatedMonthlySavingsSchema)),
    },
    { additionalProperties: s.json() },
  );
