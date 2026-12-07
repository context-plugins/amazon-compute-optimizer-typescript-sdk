import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationRulePreview = {
  ComputeOptimizerAutomationServiceListAutomationRulePreview:
    "ComputeOptimizerAutomationService.ListAutomationRulePreview",
} as const;
export type XAmzTargetListAutomationRulePreview =
  | (typeof XAmzTargetListAutomationRulePreview)[keyof typeof XAmzTargetListAutomationRulePreview]
  | (string & {});

export const xAmzTargetListAutomationRulePreviewSchema: EnumSchema<XAmzTargetListAutomationRulePreview> =
  s.enumOf<XAmzTargetListAutomationRulePreview>(XAmzTargetListAutomationRulePreview);
