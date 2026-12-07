import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaSchema, type Criteria } from "./criteria.js";
import { organizationScopeSchema, type OrganizationScope } from "./organization-scope.js";
import { recommendedActionTypeSchema, type RecommendedActionType } from "./recommended-action-type.js";
import {
  ruleTypeListAutomationRulePreviewSummariesRequestSchema,
  type RuleTypeListAutomationRulePreviewSummariesRequest,
} from "./rule-type-list-automation-rule-preview-summaries-request.js";

export type ListAutomationRulePreviewSummariesRequest = {
  /** The type of rule. */
  ruleType: RuleTypeListAutomationRulePreviewSummariesRequest;
  organizationScope?: OrganizationScope;
  /** The types of recommended actions to include in the preview. */
  recommendedActionTypes: RecommendedActionType[];
  criteria?: Criteria;
  /**
   * The maximum number of automation rule preview summaries to return in a single response. Valid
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

export const listAutomationRulePreviewSummariesRequestSchema: Schema<ListAutomationRulePreviewSummariesRequest> =
  s.object<ListAutomationRulePreviewSummariesRequest>(
    {
      ruleType: ruleTypeListAutomationRulePreviewSummariesRequestSchema,
      organizationScope: s.optional(s.lazy(() => organizationScopeSchema)),
      recommendedActionTypes: s.array(s.lazy(() => recommendedActionTypeSchema)),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
