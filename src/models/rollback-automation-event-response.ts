import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventStatusAwsComputeOptimizerOperationsApiSchema,
  type EventStatusAwsComputeOptimizerOperationsApi,
} from "./event-status-aws-compute-optimizer-operations-api.js";

export type RollbackAutomationEventResponse = {
  /** The ID of the automation event being rolled back. */
  eventId?: string;
  /** The current status of the rollback operation. */
  eventStatus?: EventStatusAwsComputeOptimizerOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackAutomationEventResponseSchema: Schema<RollbackAutomationEventResponse> =
  s.object<RollbackAutomationEventResponse>(
    {
      eventId: s.optional(s.string()),
      eventStatus: s.optional(s.lazy(() => eventStatusAwsComputeOptimizerOperationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
