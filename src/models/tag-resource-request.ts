import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acoAutomationTagSchema, type AcoAutomationTag } from "./aco-automation-tag.js";

export type TagResourceRequest = {
  /** The ARN of the resource to tag. */
  resourceArn: string;
  /**
   * The revision number of the automation rule to tag. This ensures you're tagging the correct
   * version of the rule.
   */
  ruleRevision: number;
  /** The tags to add to the resource. */
  tags: AcoAutomationTag[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    ruleRevision: s.int(),
    tags: s.array(s.lazy(() => acoAutomationTagSchema)),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
