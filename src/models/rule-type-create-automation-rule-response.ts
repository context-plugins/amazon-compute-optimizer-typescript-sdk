import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of automation rule. Can be either OrganizationRule for organization-wide rules or
 * AccountRule for account-specific rules.
 */
export const RuleTypeCreateAutomationRuleResponse = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeCreateAutomationRuleResponse =
  | (typeof RuleTypeCreateAutomationRuleResponse)[keyof typeof RuleTypeCreateAutomationRuleResponse]
  | (string & {});

export const ruleTypeCreateAutomationRuleResponseSchema: EnumSchema<RuleTypeCreateAutomationRuleResponse> =
  s.enumOf<RuleTypeCreateAutomationRuleResponse>(RuleTypeCreateAutomationRuleResponse);
