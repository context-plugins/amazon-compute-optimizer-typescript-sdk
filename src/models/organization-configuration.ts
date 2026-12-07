import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleApplyOrderSchema, type RuleApplyOrder } from "./rule-apply-order.js";

export type OrganizationConfiguration = {
  /** Specifies when organization rules should be applied relative to account rules. */
  ruleApplyOrder?: RuleApplyOrder;
  /**
   * List of specific Amazon Web Services account IDs where the organization rule should be applied.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationConfigurationSchema: Schema<OrganizationConfiguration> =
  s.object<OrganizationConfiguration>(
    {
      ruleApplyOrder: s.optional(s.lazy(() => ruleApplyOrderSchema)),
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
