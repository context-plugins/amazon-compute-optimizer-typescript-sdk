import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated enrollment status. */
export const StatusUpdateEnrollmentConfigurationResponse = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusUpdateEnrollmentConfigurationResponse =
  | (typeof StatusUpdateEnrollmentConfigurationResponse)[keyof typeof StatusUpdateEnrollmentConfigurationResponse]
  | (string & {});

export const statusUpdateEnrollmentConfigurationResponseSchema: EnumSchema<StatusUpdateEnrollmentConfigurationResponse> =
  s.enumOf<StatusUpdateEnrollmentConfigurationResponse>(StatusUpdateEnrollmentConfigurationResponse);
