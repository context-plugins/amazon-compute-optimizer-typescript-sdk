import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated status of the automation rule. */
export const StatusUpdateAutomationRuleResponse = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusUpdateAutomationRuleResponse =
  | (typeof StatusUpdateAutomationRuleResponse)[keyof typeof StatusUpdateAutomationRuleResponse]
  | (string & {});

export const statusUpdateAutomationRuleResponseSchema: EnumSchema<StatusUpdateAutomationRuleResponse> =
  s.enumOf<StatusUpdateAutomationRuleResponse>(StatusUpdateAutomationRuleResponse);
