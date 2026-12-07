import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationRulePreviewSummaries = {
  ComputeOptimizerAutomationServiceListAutomationRulePreviewSummaries:
    "ComputeOptimizerAutomationService.ListAutomationRulePreviewSummaries",
} as const;
export type XAmzTargetListAutomationRulePreviewSummaries =
  | (typeof XAmzTargetListAutomationRulePreviewSummaries)[keyof typeof XAmzTargetListAutomationRulePreviewSummaries]
  | (string & {});

export const xAmzTargetListAutomationRulePreviewSummariesSchema: EnumSchema<XAmzTargetListAutomationRulePreviewSummaries> =
  s.enumOf<XAmzTargetListAutomationRulePreviewSummaries>(XAmzTargetListAutomationRulePreviewSummaries);
