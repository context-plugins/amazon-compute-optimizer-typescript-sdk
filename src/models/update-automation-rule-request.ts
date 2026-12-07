import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { criteriaSchema, type Criteria } from "./criteria.js";
import {
  organizationConfigurationSchema,
  type OrganizationConfiguration,
} from "./organization-configuration.js";
import { recommendedActionTypeSchema, type RecommendedActionType } from "./recommended-action-type.js";
import {
  ruleTypeUpdateAutomationRuleRequestSchema,
  type RuleTypeUpdateAutomationRuleRequest,
} from "./rule-type-update-automation-rule-request.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusUpdateAutomationRuleRequestSchema,
  type StatusUpdateAutomationRuleRequest,
} from "./status-update-automation-rule-request.js";

export type UpdateAutomationRuleRequest = {
  /** The ARN of the rule to update. */
  ruleArn: string;
  /** The revision number of the rule to update. */
  ruleRevision: number;
  /**
   * The updated name of the automation rule. Must be 1-128 characters long and contain only
   * alphanumeric characters, underscores, and hyphens.
   */
  name?: string;
  /**
   * The updated description of the automation rule. Can be up to 1024 characters long and contain
   * alphanumeric characters, underscores, hyphens, spaces, and certain special characters.
   */
  description?: string;
  /**
   * The updated type of automation rule. Can be either OrganizationRule for organization-wide rules
   * or AccountRule for account-specific rules.
   */
  ruleType?: RuleTypeUpdateAutomationRuleRequest;
  organizationConfiguration?: OrganizationConfiguration;
  /**
   * The updated priority level of the automation rule, used to determine execution order when
   * multiple rules apply to the same resource.
   */
  priority?: string;
  /**
   * Updated list of recommended action types that this rule can execute, such as
   * SnapshotAndDeleteUnattachedEbsVolume or UpgradeEbsVolumeType.
   */
  recommendedActionTypes?: RecommendedActionType[];
  criteria?: Criteria;
  schedule?: Schedule;
  /** The updated status of the automation rule. Can be Active or Inactive. */
  status?: StatusUpdateAutomationRuleRequest;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAutomationRuleRequestSchema: Schema<UpdateAutomationRuleRequest> =
  s.object<UpdateAutomationRuleRequest>(
    {
      ruleArn: s.string(),
      ruleRevision: s.int(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      ruleType: s.optional(s.lazy(() => ruleTypeUpdateAutomationRuleRequestSchema)),
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      priority: s.optional(s.string()),
      recommendedActionTypes: s.optional(s.array(s.lazy(() => recommendedActionTypeSchema))),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      status: s.optional(s.lazy(() => statusUpdateAutomationRuleRequestSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
