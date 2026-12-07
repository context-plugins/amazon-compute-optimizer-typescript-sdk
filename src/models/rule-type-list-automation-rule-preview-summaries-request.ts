import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of rule. */
export const RuleTypeListAutomationRulePreviewSummariesRequest = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleTypeListAutomationRulePreviewSummariesRequest =
  | (typeof RuleTypeListAutomationRulePreviewSummariesRequest)[keyof typeof RuleTypeListAutomationRulePreviewSummariesRequest]
  | (string & {});

export const ruleTypeListAutomationRulePreviewSummariesRequestSchema: EnumSchema<RuleTypeListAutomationRulePreviewSummariesRequest> =
  s.enumOf<RuleTypeListAutomationRulePreviewSummariesRequest>(
    RuleTypeListAutomationRulePreviewSummariesRequest,
  );
