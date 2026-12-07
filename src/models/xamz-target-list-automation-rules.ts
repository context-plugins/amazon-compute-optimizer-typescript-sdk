import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAutomationRules = {
  ComputeOptimizerAutomationServiceListAutomationRules:
    "ComputeOptimizerAutomationService.ListAutomationRules",
} as const;
export type XAmzTargetListAutomationRules =
  | (typeof XAmzTargetListAutomationRules)[keyof typeof XAmzTargetListAutomationRules]
  | (string & {});

export const xAmzTargetListAutomationRulesSchema: EnumSchema<XAmzTargetListAutomationRules> =
  s.enumOf<XAmzTargetListAutomationRules>(XAmzTargetListAutomationRules);
