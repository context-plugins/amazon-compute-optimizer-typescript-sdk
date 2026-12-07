import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies when organization rules should be applied relative to account rules. */
export const RuleApplyOrder = {
  BeforeAccountRules: "BeforeAccountRules",
  AfterAccountRules: "AfterAccountRules",
} as const;
export type RuleApplyOrder = (typeof RuleApplyOrder)[keyof typeof RuleApplyOrder] | (string & {});

export const ruleApplyOrderSchema: EnumSchema<RuleApplyOrder> = s.enumOf<RuleApplyOrder>(RuleApplyOrder);
