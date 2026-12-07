import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaSchema, type Criteria } from "./criteria.js";
import {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./organization-configuration.js";
import { recommendedActionTypeSchema, type RecommendedActionType } from "./recommended-action-type.js";
import {
  ruleTypeUpdateAutomationRuleResponseSchema,
  type RuleTypeUpdateAutomationRuleResponse,
} from "./rule-type-update-automation-rule-response.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusUpdateAutomationRuleResponseSchema,
  type StatusUpdateAutomationRuleResponse,
} from "./status-update-automation-rule-response.js";

export type UpdateAutomationRuleResponse = {
  /** The ARN of the updated rule. */
  ruleArn?: string;
  /** The new revision number of the updated rule. */
  ruleRevision?: number;
  /** The updated name of the automation rule. */
  name?: string;
  /** The updated description of the automation rule. */
  description?: string;
  /** The updated type of automation rule. */
  ruleType?: RuleTypeUpdateAutomationRuleResponse;
  organizationConfiguration?: OrganizationConfiguration;
  /** The updated priority level of the automation rule. */
  priority?: string;
  /** The updated list of recommended action types. */
  recommendedActionTypes?: RecommendedActionType[];
  criteria?: Criteria;
  schedule?: Schedule;
  /** The updated status of the automation rule. */
  status?: StatusUpdateAutomationRuleResponse;
  /** The timestamp when the automation rule was originally created. */
  createdTimestamp?: string;
  /** The timestamp when the automation rule was last updated. */
  lastUpdatedTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAutomationRuleResponseSchema: Schema<UpdateAutomationRuleResponse> =
  s.object<UpdateAutomationRuleResponse>(
    {
      ruleArn: s.optional(s.string()),
      ruleRevision: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      ruleType: s.optional(s.lazy(() => ruleTypeUpdateAutomationRuleResponseSchema)),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      priority: s.optional(s.string()),
      recommendedActionTypes: s.optional(s.array(s.lazy(() => recommendedActionTypeSchema))),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusUpdateAutomationRuleResponseSchema)),
      createdTimestamp: s.optional(s.string()),
      lastUpdatedTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
