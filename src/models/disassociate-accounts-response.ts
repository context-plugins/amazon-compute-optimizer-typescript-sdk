import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateAccountsResponse = {
  /** The IDs of the member accounts that were successfully disassociated. */
  accountIds?: string[];
  /** Any errors that occurred during the disassociation process. */
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateAccountsResponseSchema: Schema<DisassociateAccountsResponse> =
  s.object<DisassociateAccountsResponse>(
    {
      accountIds: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
