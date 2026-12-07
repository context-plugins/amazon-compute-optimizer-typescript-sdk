import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the rollback operation. */
export const EventStatusAwsComputeOptimizerOperationsApi = {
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
export type EventStatusAwsComputeOptimizerOperationsApi =
  | (typeof EventStatusAwsComputeOptimizerOperationsApi)[keyof typeof EventStatusAwsComputeOptimizerOperationsApi]
  | (string & {});

export const eventStatusAwsComputeOptimizerOperationsApiSchema: EnumSchema<EventStatusAwsComputeOptimizerOperationsApi> =
  s.enumOf<EventStatusAwsComputeOptimizerOperationsApi>(EventStatusAwsComputeOptimizerOperationsApi);
