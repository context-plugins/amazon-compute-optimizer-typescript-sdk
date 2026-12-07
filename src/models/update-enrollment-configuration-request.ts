import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateEnrollmentConfigurationRequestSchema,
  type StatusUpdateEnrollmentConfigurationRequest,
} from "./status-update-enrollment-configuration-request.js";

export type UpdateEnrollmentConfigurationRequest = {
  /**
   * The desired enrollment status. Active - Enables the Automation feature for your account.
   * Inactive - Disables the Automation feature for your account and stops all of your automation
   * rules. If you opt in again later, all rules will be inactive, and you must enable the rules you
   * want to run. You must wait at least 24 hours after opting out to opt in again. The Pending and
   * Failed options cannot be used to update the enrollment status of an account. They are returned
   * in the response of a request to update the enrollment status of an account. If you are a member
   * account, your account must be disass
   */
  status: StatusUpdateEnrollmentConfigurationRequest;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * Must be 1-64 characters long and contain only alphanumeric characters, underscores, and
   * hyphens.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentConfigurationRequestSchema: Schema<UpdateEnrollmentConfigurationRequest> =
  s.object<UpdateEnrollmentConfigurationRequest>(
    {
      status: statusUpdateEnrollmentConfigurationRequestSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
