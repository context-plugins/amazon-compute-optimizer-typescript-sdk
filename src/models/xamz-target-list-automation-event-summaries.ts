import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationEventSummaries = {
  ComputeOptimizerAutomationServiceListAutomationEventSummaries:
    "ComputeOptimizerAutomationService.ListAutomationEventSummaries",
} as const;
export type XAmzTargetListAutomationEventSummaries =
  | (typeof XAmzTargetListAutomationEventSummaries)[keyof typeof XAmzTargetListAutomationEventSummaries]
  | (string & {});

export const xAmzTargetListAutomationEventSummariesSchema: EnumSchema<XAmzTargetListAutomationEventSummaries> =
  s.enumOf<XAmzTargetListAutomationEventSummaries>(XAmzTargetListAutomationEventSummaries);
