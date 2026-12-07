import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountInfoSchema, type AccountInfo } from "./account-info.js";

export type ListAccountsResponse = {
  /** The list of accounts in your organization enrolled in Compute Optimizer */
  accounts: AccountInfo[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountsResponseSchema: Schema<ListAccountsResponse> = s.object<ListAccountsResponse>(
  {
    accounts: s.array(s.lazy(() => accountInfoSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
