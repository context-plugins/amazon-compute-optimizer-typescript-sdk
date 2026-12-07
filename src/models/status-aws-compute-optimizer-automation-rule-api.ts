import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the automation rule (Active or Inactive). */
export const StatusAwsComputeOptimizerAutomationRuleApi = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusAwsComputeOptimizerAutomationRuleApi =
  | (typeof StatusAwsComputeOptimizerAutomationRuleApi)[keyof typeof StatusAwsComputeOptimizerAutomationRuleApi]
  | (string & {});

export const statusAwsComputeOptimizerAutomationRuleApiSchema: EnumSchema<StatusAwsComputeOptimizerAutomationRuleApi> =
  s.enumOf<StatusAwsComputeOptimizerAutomationRuleApi>(StatusAwsComputeOptimizerAutomationRuleApi);
