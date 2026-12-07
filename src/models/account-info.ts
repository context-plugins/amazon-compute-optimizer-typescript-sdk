import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationRuleModeSchema, type OrganizationRuleMode } from "./organization-rule-mode.js";
import { statusSchema, type Status } from "./status.js";

export type AccountInfo = {
  /** The ID of the Amazon Web Services account. */
  accountId: string;
  /** The enrollment status of the account: Active, Inactive, Pending, or Failed. */
  status: Status;
  /**
   * Specifies whether the management account can create Automation rules that implement
   * optimization actions for this account.
   */
  organizationRuleMode: OrganizationRuleMode;
  /** The reason for the current Automation enrollment status. */
  statusReason?: string;
  /** The timestamp when the account's Automation enrollment status was last updated. */
  lastUpdatedTimestamp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountInfoSchema: Schema<AccountInfo> = s.object<AccountInfo>(
  {
    accountId: s.string(),
    status: statusSchema,
    organizationRuleMode: organizationRuleModeSchema,
    statusReason: s.optional(s.string()),
    lastUpdatedTimestamp: s.string(),
  },
  { additionalProperties: s.json() },
);
