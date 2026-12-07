import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the automation rule. Can be Active or Inactive. */
export const StatusCreateAutomationRuleResponse = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusCreateAutomationRuleResponse =
  | (typeof StatusCreateAutomationRuleResponse)[keyof typeof StatusCreateAutomationRuleResponse]
  | (string & {});

export const statusCreateAutomationRuleResponseSchema: EnumSchema<StatusCreateAutomationRuleResponse> =
  s.enumOf<StatusCreateAutomationRuleResponse>(StatusCreateAutomationRuleResponse);
