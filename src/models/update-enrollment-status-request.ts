import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateEnrollmentStatusRequestSchema,
  type StatusUpdateEnrollmentStatusRequest,
} from "./status-update-enrollment-status-request.js";

export type UpdateEnrollmentStatusRequest = {
  /**
   * The new enrollment status of the account. The following status options are available: Active -
   * Opts in your account to the Compute Optimizer service. Compute Optimizer begins analyzing the
   * configuration and utilization metrics of your Amazon Web Services resources after you opt in.
   * For more information, see Metrics analyzed by Compute Optimizer in the Compute Optimizer User
   * Guide. Inactive - Opts out your account from the Compute Optimizer service. Your account's
   * recommendations and related metrics data will be deleted from Compute Optimizer after you opt
   * out. The Pending and Failed options ca
   */
  status: StatusUpdateEnrollmentStatusRequest;
  /**
   * Indicates whether to enroll member accounts of the organization if the account is the
   * management account of an organization.
   */
  includeMemberAccounts?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentStatusRequestSchema: Schema<UpdateEnrollmentStatusRequest> =
  s.object<UpdateEnrollmentStatusRequest>(
    {
      status: statusUpdateEnrollmentStatusRequestSchema,
      includeMemberAccounts: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
