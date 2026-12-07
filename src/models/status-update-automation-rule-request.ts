import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated status of the automation rule. Can be Active or Inactive. */
export const StatusUpdateAutomationRuleRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusUpdateAutomationRuleRequest =
  | (typeof StatusUpdateAutomationRuleRequest)[keyof typeof StatusUpdateAutomationRuleRequest]
  | (string & {});

export const statusUpdateAutomationRuleRequestSchema: EnumSchema<StatusUpdateAutomationRuleRequest> =
  s.enumOf<StatusUpdateAutomationRuleRequest>(StatusUpdateAutomationRuleRequest);
