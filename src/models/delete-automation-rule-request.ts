import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAutomationRuleRequest = {
  /** The ARN of the rule to delete. */
  ruleArn: string;
  /** The revision number of the rule to delete. */
  ruleRevision: number;
  /** A unique identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAutomationRuleRequestSchema: Schema<DeleteAutomationRuleRequest> =
  s.object<DeleteAutomationRuleRequest>(
    {
      ruleArn: s.string(),
      ruleRevision: s.int(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
