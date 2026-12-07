import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaSchema, type Criteria } from "./criteria.js";
import { organizationScopeSchema, type OrganizationScope } from "./organization-scope.js";
import { recommendedActionTypeSchema, type RecommendedActionType } from "./recommended-action-type.js";
import {
  ruleTypeCreateAutomationRuleRequestSchema,
  type RuleTypeCreateAutomationRuleRequest,
} from "./rule-type-create-automation-rule-request.js";

export type ListAutomationRulePreviewRequest = {
  /**
   * The type of rule. Only the management account or a delegated administrator can set the ruleType
   * to be OrganizationRule.
   */
  ruleType: RuleTypeCreateAutomationRuleRequest;
  organizationScope?: OrganizationScope;
  /** The types of recommended actions to include in the preview. */
  recommendedActionTypes: RecommendedActionType[];
  criteria?: Criteria;
  /**
   * The maximum number of automation rule preview results to return in a single response. Valid
   * range is 1-1000.
   */
  maxResults?: number;
  /**
   * A token used for pagination to retrieve the next set of results when the response is truncated.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomationRulePreviewRequestSchema: Schema<ListAutomationRulePreviewRequest> =
  s.object<ListAutomationRulePreviewRequest>(
    {
      ruleType: ruleTypeCreateAutomationRuleRequestSchema,
      organizationScope: s.optional(s.lazy(() => organizationScopeSchema)),
      recommendedActionTypes: s.array(s.lazy(() => recommendedActionTypeSchema)),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
