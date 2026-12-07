import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The desired enrollment status. Active - Enables the Automation feature for your account. Inactive
 * - Disables the Automation feature for your account and stops all of your automation rules. If you
 * opt in again later, all rules will be inactive, and you must enable the rules you want to run.
 * You must wait at least 24 hours after opting out to opt in again. The Pending and Failed options
 * cannot be used to update the enrollment status of an account. They are returned in the response
 * of a request to update the enrollment status of an account. If you are a member account, your
 * account must be disass
 */
export const StatusUpdateEnrollmentConfigurationRequest = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusUpdateEnrollmentConfigurationRequest =
  | (typeof StatusUpdateEnrollmentConfigurationRequest)[keyof typeof StatusUpdateEnrollmentConfigurationRequest]
  | (string & {});

export const statusUpdateEnrollmentConfigurationRequestSchema: EnumSchema<StatusUpdateEnrollmentConfigurationRequest> =
  s.enumOf<StatusUpdateEnrollmentConfigurationRequest>(StatusUpdateEnrollmentConfigurationRequest);
