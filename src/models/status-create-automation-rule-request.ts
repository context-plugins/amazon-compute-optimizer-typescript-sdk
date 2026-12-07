import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the rule */
export const StatusCreateAutomationRuleRequest = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusCreateAutomationRuleRequest =
  | (typeof StatusCreateAutomationRuleRequest)[keyof typeof StatusCreateAutomationRuleRequest]
  | (string & {});

export const statusCreateAutomationRuleRequestSchema: EnumSchema<StatusCreateAutomationRuleRequest> =
  s.enumOf<StatusCreateAutomationRuleRequest>(StatusCreateAutomationRuleRequest);
