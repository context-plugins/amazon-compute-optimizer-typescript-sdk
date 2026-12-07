import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameScopeSchema, type NameScope } from "./name-scope.js";

export type Scope = {
  /**
   * The name of the scope. The following scopes are possible: Organization - Specifies that the
   * recommendation preference applies at the organization level, for all member accounts of an
   * organization. AccountId - Specifies that the recommendation preference applies at the account
   * level, for all resources of a given resource type in an account. ResourceArn - Specifies that
   * the recommendation preference applies at the individual resource level.
   */
  name?: NameScope;
  /**
   * The value of the scope. If you specified the name of the scope as: Organization - The value
   * must be ALL_ACCOUNTS. AccountId - The value must be a 12-digit Amazon Web Services account ID.
   * ResourceArn - The value must be the Amazon Resource Name (ARN) of an EC2 instance or an Auto
   * Scaling group. Only EC2 instance and Auto Scaling group ARNs are currently supported.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeSchema: Schema<Scope> = s.object<Scope>(
  {
    name: s.optional(s.lazy(() => nameScopeSchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
