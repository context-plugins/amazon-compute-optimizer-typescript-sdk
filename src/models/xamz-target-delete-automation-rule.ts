import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAutomationRule = {
  ComputeOptimizerAutomationServiceDeleteAutomationRule:
    "ComputeOptimizerAutomationService.DeleteAutomationRule",
} as const;
export type XAmzTargetDeleteAutomationRule =
  | (typeof XAmzTargetDeleteAutomationRule)[keyof typeof XAmzTargetDeleteAutomationRule]
  | (string & {});

export const xAmzTargetDeleteAutomationRuleSchema: EnumSchema<XAmzTargetDeleteAutomationRule> =
  s.enumOf<XAmzTargetDeleteAutomationRule>(XAmzTargetDeleteAutomationRule);
