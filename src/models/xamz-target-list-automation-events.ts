import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationEvents = {
  ComputeOptimizerAutomationServiceListAutomationEvents:
    "ComputeOptimizerAutomationService.ListAutomationEvents",
} as const;
export type XAmzTargetListAutomationEvents =
  | (typeof XAmzTargetListAutomationEvents)[keyof typeof XAmzTargetListAutomationEvents]
  | (string & {});

export const xAmzTargetListAutomationEventsSchema: EnumSchema<XAmzTargetListAutomationEvents> =
  s.enumOf<XAmzTargetListAutomationEvents>(XAmzTargetListAutomationEvents);
