import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of rule. Only the management account or a delegated administrator can set the ruleType
 * to be OrganizationRule.
 */
export const RuleTypeCreateAutomationRuleRequest = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeCreateAutomationRuleRequest =
  | (typeof RuleTypeCreateAutomationRuleRequest)[keyof typeof RuleTypeCreateAutomationRuleRequest]
  | (string & {});

export const ruleTypeCreateAutomationRuleRequestSchema: EnumSchema<RuleTypeCreateAutomationRuleRequest> =
  s.enumOf<RuleTypeCreateAutomationRuleRequest>(RuleTypeCreateAutomationRuleRequest);
