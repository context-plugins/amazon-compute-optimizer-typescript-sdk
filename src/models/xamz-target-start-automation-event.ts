import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartAutomationEvent = {
  ComputeOptimizerAutomationServiceStartAutomationEvent:
    "ComputeOptimizerAutomationService.StartAutomationEvent",
} as const;
export type XAmzTargetStartAutomationEvent =
  | (typeof XAmzTargetStartAutomationEvent)[keyof typeof XAmzTargetStartAutomationEvent]
  | (string & {});

export const xAmzTargetStartAutomationEventSchema: EnumSchema<XAmzTargetStartAutomationEvent> =
  s.enumOf<XAmzTargetStartAutomationEvent>(XAmzTargetStartAutomationEvent);
