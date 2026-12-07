import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAccountsRequest = {
  /** The IDs of the member accounts to associate. You can specify up to 50 account IDs. */
  accountIds: string[];
  /**
   * A unique identifier to ensure idempotency of the request. Valid for 24 hours after creation.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAccountsRequestSchema: Schema<AssociateAccountsRequest> =
  s.object<AssociateAccountsRequest>(
    {
      accountIds: s.array(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
