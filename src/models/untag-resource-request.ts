import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /** The ARN of the resource to untag. */
  resourceArn: string;
  /**
   * The revision number of the automation rule to untag. This ensures you're untagging the correct
   * version of the rule.
   */
  ruleRevision: number;
  /** The keys of the tags to remove from the resource. */
  tagKeys: string[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    ruleRevision: s.int(),
    tagKeys: s.array(s.string()),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
