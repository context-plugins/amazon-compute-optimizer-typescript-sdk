import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of automation rule. */
export const RuleTypeGetAutomationRuleResponse = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeGetAutomationRuleResponse =
  | (typeof RuleTypeGetAutomationRuleResponse)[keyof typeof RuleTypeGetAutomationRuleResponse]
  | (string & {});

export const ruleTypeGetAutomationRuleResponseSchema: EnumSchema<RuleTypeGetAutomationRuleResponse> =
  s.enumOf<RuleTypeGetAutomationRuleResponse>(RuleTypeGetAutomationRuleResponse);
