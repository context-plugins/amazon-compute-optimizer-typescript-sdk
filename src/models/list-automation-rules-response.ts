import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationRuleSchema, type AutomationRule } from "./automation-rule.js";

export type ListAutomationRulesResponse = {
  /** The list of automation rules that match the specified criteria. */
  automationRules?: AutomationRule[];
  /**
   * A token used for pagination. If present, indicates there are more results available and can be
   * used in subsequent requests.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationRulesResponseSchema: Schema<ListAutomationRulesResponse> =
  s.object<ListAutomationRulesResponse>(
    {
      automationRules: s.optional(s.array(s.lazy(() => automationRuleSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
