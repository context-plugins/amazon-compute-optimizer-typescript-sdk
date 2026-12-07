import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of automation rule (OrganizationRule or AccountRule). */
export const RuleType = {
  OrganizationRule: "OrganizationRule",
  AccountRule: "AccountRule",
} as const;
export type RuleType = (typeof RuleType)[keyof typeof RuleType] | (string & {});

export const ruleTypeSchema: EnumSchema<RuleType> = s.enumOf<RuleType>(RuleType);
