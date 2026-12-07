import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the management account can create Automation rules that implement optimization
 * actions for this account.
 */
export const OrganizationRuleMode = {
  AnyAllowed: "AnyAllowed",
  NoneAllowed: "NoneAllowed",
} as const;
export type OrganizationRuleMode =
  | (typeof OrganizationRuleMode)[keyof typeof OrganizationRuleMode]
  | (string & {});

export const organizationRuleModeSchema: EnumSchema<OrganizationRuleMode> =
  s.enumOf<OrganizationRuleMode>(OrganizationRuleMode);
