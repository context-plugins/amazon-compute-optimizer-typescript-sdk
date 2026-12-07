import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated type of automation rule. */
export const RuleTypeUpdateAutomationRuleResponse = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeUpdateAutomationRuleResponse =
  | (typeof RuleTypeUpdateAutomationRuleResponse)[keyof typeof RuleTypeUpdateAutomationRuleResponse]
  | (string & {});

export const ruleTypeUpdateAutomationRuleResponseSchema: EnumSchema<RuleTypeUpdateAutomationRuleResponse> =
  s.enumOf<RuleTypeUpdateAutomationRuleResponse>(RuleTypeUpdateAutomationRuleResponse);
