import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acoAutomationTagSchema, type AcoAutomationTag } from "./aco-automation-tag.js";
import { criteriaSchema, type Criteria } from "./criteria.js";
import {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./organization-configuration.js";
import { recommendedActionTypeSchema, type RecommendedActionType } from "./recommended-action-type.js";
import {
  ruleTypeGetAutomationRuleResponseSchema,
  type RuleTypeGetAutomationRuleResponse,
} from "./rule-type-get-automation-rule-response.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusAwsComputeOptimizerAutomationRuleApiSchema,
  type StatusAwsComputeOptimizerAutomationRuleApi,
} from "./status-aws-compute-optimizer-automation-rule-api.js";

export type GetAutomationRuleResponse = {
  /** The Amazon Resource Name (ARN) of the automation rule. */
  ruleArn?: string;
  /** The unique identifier of the automation rule. */
  ruleId?: string;
  /** The name of the automation rule. */
  name?: string;
  /** A description of the automation rule. */
  description?: string;
  /** The type of automation rule. */
  ruleType?: RuleTypeGetAutomationRuleResponse;
  /** The revision number of the automation rule. */
  ruleRevision?: number;
  /** The 12-digit Amazon Web Services account ID that owns this automation rule. */
  accountId?: string;
  organizationConfiguration?: OrganizationConfiguration;
  /**
   * A string representation of a decimal number between 0 and 1 (having up to 30 digits after the
   * decimal point) that determines the priority of the rule.
   */
  priority?: string;
  /** List of recommended action types that this rule can execute. */
  recommendedActionTypes?: RecommendedActionType[];
  criteria?: Criteria;
  schedule?: Schedule;
  /** The current status of the automation rule (Active or Inactive). */
  status?: StatusAwsComputeOptimizerAutomationRuleApi;
  /** The tags associated with the automation rule. */
  tags?: AcoAutomationTag[];
  /** The timestamp when the automation rule was created. */
  createdTimestamp?: string;
  /** The timestamp when the automation rule was last updated. */
  lastUpdatedTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomationRuleResponseSchema: Schema<GetAutomationRuleResponse> =
  s.object<GetAutomationRuleResponse>(
    {
      ruleArn: s.optional(s.string()),
      ruleId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      ruleType: s.optional(s.lazy(() => ruleTypeGetAutomationRuleResponseSchema)),
      ruleRevision: s.optional(s.int()),
      accountId: s.optional(s.string()),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      priority: s.optional(s.string()),
      recommendedActionTypes: s.optional(s.array(s.lazy(() => recommendedActionTypeSchema))),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusAwsComputeOptimizerAutomationRuleApiSchema)),
      tags: s.optional(s.array(s.lazy(() => acoAutomationTagSchema))),
      createdTimestamp: s.optional(s.string()),
      lastUpdatedTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
