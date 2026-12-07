import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationEventSteps = {
  ComputeOptimizerAutomationServiceListAutomationEventSteps:
    "ComputeOptimizerAutomationService.ListAutomationEventSteps",
} as const;
export type XAmzTargetListAutomationEventSteps =
  | (typeof XAmzTargetListAutomationEventSteps)[keyof typeof XAmzTargetListAutomationEventSteps]
  | (string & {});

export const xAmzTargetListAutomationEventStepsSchema: EnumSchema<XAmzTargetListAutomationEventSteps> =
  s.enumOf<XAmzTargetListAutomationEventSteps>(XAmzTargetListAutomationEventSteps);
