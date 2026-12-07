import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the automation event. */
export const EventStatus = {
  Ready: "Ready",
  InProgress: "InProgress",
  Complete: "Complete",
  Failed: "Failed",
  Cancelled: "Cancelled",
  RollbackReady: "RollbackReady",
  RollbackInProgress: "RollbackInProgress",
  RollbackComplete: "RollbackComplete",
  RollbackFailed: "RollbackFailed",
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus] | (string & {});

export const eventStatusSchema: EnumSchema<EventStatus> = s.enumOf<EventStatus>(EventStatus);
