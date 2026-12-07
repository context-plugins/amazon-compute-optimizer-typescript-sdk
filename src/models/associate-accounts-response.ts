import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAccountsResponse = {
  /** The IDs of the member accounts that were successfully associated. */
  accountIds?: string[];
  /** Any errors that occurred during the association process. */
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAccountsResponseSchema: Schema<AssociateAccountsResponse> =
  s.object<AssociateAccountsResponse>(
    {
      accountIds: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
