import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAutomationRule = {
  ComputeOptimizerAutomationServiceUpdateAutomationRule:
    "ComputeOptimizerAutomationService.UpdateAutomationRule",
} as const;
export type XAmzTargetUpdateAutomationRule =
  | (typeof XAmzTargetUpdateAutomationRule)[keyof typeof XAmzTargetUpdateAutomationRule]
  | (string & {});

export const xAmzTargetUpdateAutomationRuleSchema: EnumSchema<XAmzTargetUpdateAutomationRule> =
  s.enumOf<XAmzTargetUpdateAutomationRule>(XAmzTargetUpdateAutomationRule);
