import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAutomationRule = {
  ComputeOptimizerAutomationServiceGetAutomationRule: "ComputeOptimizerAutomationService.GetAutomationRule",
} as const;
export type XAmzTargetGetAutomationRule =
  | (typeof XAmzTargetGetAutomationRule)[keyof typeof XAmzTargetGetAutomationRule]
  | (string & {});

export const xAmzTargetGetAutomationRuleSchema: EnumSchema<XAmzTargetGetAutomationRule> =
  s.enumOf<XAmzTargetGetAutomationRule>(XAmzTargetGetAutomationRule);
