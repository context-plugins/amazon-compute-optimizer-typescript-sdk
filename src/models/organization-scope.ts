import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationScope = {
  /** List of Amazon Web Services account IDs to include in the organization scope. */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationScopeSchema: Schema<OrganizationScope> = s.object<OrganizationScope>(
  {
    accountIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
