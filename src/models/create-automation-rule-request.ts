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
  ruleTypeCreateAutomationRuleRequestSchema,
  type RuleTypeCreateAutomationRuleRequest,
} from "./rule-type-create-automation-rule-request.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  statusCreateAutomationRuleRequestSchema,
  type StatusCreateAutomationRuleRequest,
} from "./status-create-automation-rule-request.js";

export type CreateAutomationRuleRequest = {
  /** The name of the automation rule. */
  name: string;
  /** A description of the automation rule. */
  description?: string;
  /**
   * The type of rule. Only the management account or a delegated administrator can set the ruleType
   * to be OrganizationRule.
   */
  ruleType: RuleTypeCreateAutomationRuleRequest;
  organizationConfiguration?: OrganizationConfiguration;
  /**
   * A string representation of a decimal number between 0 and 1 (having up to 30 digits after the
   * decimal point) that determines the priority of the rule. When multiple rules match the same
   * recommended action, Compute Optimizer assigns the action to the rule with the lowest priority
   * value (highest priority), even if that rule is scheduled to run later than other matching
   * rules.
   */
  priority?: string;
  /** The types of recommended actions this rule will automate. */
  recommendedActionTypes: RecommendedActionType[];
  criteria?: Criteria;
  schedule: Schedule;
  /** The status of the rule */
  status: StatusCreateAutomationRuleRequest;
  /** The tags to associate with the rule. */
  tags?: AcoAutomationTag[];
  /** A unique identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAutomationRuleRequestSchema: Schema<CreateAutomationRuleRequest> =
  s.object<CreateAutomationRuleRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      ruleType: ruleTypeCreateAutomationRuleRequestSchema,
      organizationConfiguration: s.optional(s.lazy(() => organizationConfigurationSchema)),
      priority: s.optional(s.string()),
      recommendedActionTypes: s.array(s.lazy(() => recommendedActionTypeSchema)),
      criteria: s.optional(s.lazy(() => criteriaSchema)),
      schedule: scheduleSchema,
      status: statusCreateAutomationRuleRequestSchema,
      tags: s.optional(s.array(s.lazy(() => acoAutomationTagSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
