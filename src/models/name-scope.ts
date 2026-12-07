import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the scope. The following scopes are possible: Organization - Specifies that the
 * recommendation preference applies at the organization level, for all member accounts of an
 * organization. AccountId - Specifies that the recommendation preference applies at the account
 * level, for all resources of a given resource type in an account. ResourceArn - Specifies that the
 * recommendation preference applies at the individual resource level.
 */
export const NameScope = {
  Organization: "Organization",
  AccountId: "AccountId",
  ResourceArn: "ResourceArn",
} as const;
export type NameScope = (typeof NameScope)[keyof typeof NameScope] | (string & {});

export const nameScopeSchema: EnumSchema<NameScope> = s.enumOf<NameScope>(NameScope);
