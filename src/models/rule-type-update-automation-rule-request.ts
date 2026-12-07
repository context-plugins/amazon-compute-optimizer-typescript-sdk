import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated type of automation rule. Can be either OrganizationRule for organization-wide rules
 * or AccountRule for account-specific rules.
 */
export const RuleTypeUpdateAutomationRuleRequest = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeUpdateAutomationRuleRequest =
  | (typeof RuleTypeUpdateAutomationRuleRequest)[keyof typeof RuleTypeUpdateAutomationRuleRequest]
  | (string & {});

export const ruleTypeUpdateAutomationRuleRequestSchema: EnumSchema<RuleTypeUpdateAutomationRuleRequest> =
  s.enumOf<RuleTypeUpdateAutomationRuleRequest>(RuleTypeUpdateAutomationRuleRequest);
