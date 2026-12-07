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
  ruleTypeCreateAutomationRuleResponseSchema,
  type RuleTypeCreateAutomationRuleResponse,
} from "./rule-type-create-automation-rule-response.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusCreateAutomationRuleResponseSchema,
  type StatusCreateAutomationRuleResponse,
} from "./status-create-automation-rule-response.js";

export type CreateAutomationRuleResponse = {
  /** The Amazon Resource Name (ARN) of the created rule. */
  ruleArn?: string;
  /** The unique identifier of the created rule. */
  ruleId?: string;
  /**
   * The name of the automation rule. Must be 1-128 characters long and contain only alphanumeric
   * characters, underscores, and hyphens.
   */
  name?: string;
  /**
   * A description of the automation rule. Can be up to 1024 characters long and contain
   * alphanumeric characters, underscores, hyphens, spaces, and certain special characters.
   */
  description?: string;
  /**
   * The type of automation rule. Can be either OrganizationRule for organization-wide rules or
   * AccountRule for account-specific rules.
   */
  ruleType?: RuleTypeCreateAutomationRuleResponse;
  /**
   * The revision number of the automation rule. This is incremented each time the rule is updated.
   */
  ruleRevision?: number;
  organizationConfiguration?: OrganizationConfiguration;
  /**
   * The priority level of the automation rule, used to determine execution order when multiple
   * rules apply to the same resource.
   */
  priority?: string;
  /**
   * List of recommended action types that this rule can execute, such as
   * SnapshotAndDeleteUnattachedEbsVolume or UpgradeEbsVolumeType.
   */
  recommendedActionTypes?: RecommendedActionType[];
  criteria?: Criteria;
  schedule?: Schedule;
  /** The current status of the automation rule. Can be Active or Inactive. */
  status?: StatusCreateAutomationRuleResponse;
  /**
   * A list of key-value pairs used to categorize and organize the automation rule. Maximum of 200
   * tags allowed.
   */
  tags?: AcoAutomationTag[];
  /** The timestamp when the automation rule was created. */
  createdTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAutomationRuleResponseSchema: Schema<CreateAutomationRuleResponse> =
  s.object<CreateAutomationRuleResponse>(
    {
      ruleArn: s.optional(s.string()),
      ruleId: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      ruleType: s.optional(s.lazy(() => ruleTypeCreateAutomationRuleResponseSchema)),
      ruleRevision: s.optional(s.int()),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      priority: s.optional(s.string()),
      recommendedActionTypes: s.optional(s.array(s.lazy(() => recommendedActionTypeSchema))),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusCreateAutomationRuleResponseSchema)),
      tags: s.optional(s.array(s.lazy(() => acoAutomationTagSchema))),
      createdTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
