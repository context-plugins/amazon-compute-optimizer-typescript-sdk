import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new enrollment status of the account. The following status options are available: Active -
 * Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the
 * configuration and utilization metrics of your Amazon Web Services resources after you opt in. For
 * more information, see Metrics analyzed by Compute Optimizer in the Compute Optimizer User Guide.
 * Inactive - Opts out your account from the Compute Optimizer service. Your account's
 * recommendations and related metrics data will be deleted from Compute Optimizer after you opt
 * out. The Pending and Failed options ca
 */
export const StatusUpdateEnrollmentStatusRequest = {
  Active: "Active",
  Inactive: "Inactive",
  Pending: "Pending",
  Failed: "Failed",
} as const;
export type StatusUpdateEnrollmentStatusRequest =
  | (typeof StatusUpdateEnrollmentStatusRequest)[keyof typeof StatusUpdateEnrollmentStatusRequest]
  | (string & {});

export const statusUpdateEnrollmentStatusRequestSchema: EnumSchema<StatusUpdateEnrollmentStatusRequest> =
  s.enumOf<StatusUpdateEnrollmentStatusRequest>(StatusUpdateEnrollmentStatusRequest);
