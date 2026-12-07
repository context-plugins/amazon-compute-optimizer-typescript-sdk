import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsComputeOptimizerAutomationRuleApi = {
  ComputeOptimizerAutomationServiceCreateAutomationRule:
    "ComputeOptimizerAutomationService.CreateAutomationRule",
} as const;
export type XAmzTargetAwsComputeOptimizerAutomationRuleApi =
  | (typeof XAmzTargetAwsComputeOptimizerAutomationRuleApi)[keyof typeof XAmzTargetAwsComputeOptimizerAutomationRuleApi]
  | (string & {});

export const xAmzTargetAwsComputeOptimizerAutomationRuleApiSchema: EnumSchema<XAmzTargetAwsComputeOptimizerAutomationRuleApi> =
  s.enumOf<XAmzTargetAwsComputeOptimizerAutomationRuleApi>(XAmzTargetAwsComputeOptimizerAutomationRuleApi);
