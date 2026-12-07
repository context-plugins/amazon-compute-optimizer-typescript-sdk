import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutomationRuleRequest = {
  /** The ARN of the rule to retrieve. */
  ruleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomationRuleRequestSchema: Schema<GetAutomationRuleRequest> =
  s.object<GetAutomationRuleRequest>(
    {
      ruleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
