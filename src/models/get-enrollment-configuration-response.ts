import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { organizationRuleModeSchema, type OrganizationRuleMode } from "./organization-rule-mode.js";
import {
  statusAwsComputeOptimizerOperationsApiSchema,
  type StatusAwsComputeOptimizerOperationsApi,
} from "./status-aws-compute-optimizer-operations-api.js";

export type GetEnrollmentConfigurationResponse = {
  /** The current enrollment status. */
  status: StatusAwsComputeOptimizerOperationsApi;
  /** The reason for the current enrollment status. */
  statusReason?: string;
  /**
   * Specifies whether the management account can create Automation rules that implement
   * optimization actions for this account.
   */
  organizationRuleMode?: OrganizationRuleMode;
  /** The timestamp of the last update to the enrollment configuration. */
  lastUpdatedTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnrollmentConfigurationResponseSchema: Schema<GetEnrollmentConfigurationResponse> =
  s.object<GetEnrollmentConfigurationResponse>(
    {
      status: statusAwsComputeOptimizerOperationsApiSchema,
      statusReason: s.optional(s.string()),
      organizationRuleMode: s.optional(s.lazy(() => organizationRuleModeSchema)),
      lastUpdatedTimestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
