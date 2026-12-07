import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountEnrollmentStatusSchema, type AccountEnrollmentStatus } from "./account-enrollment-status.js";

export type GetEnrollmentStatusesForOrganizationResponse = {
  /** An array of objects that describe the enrollment statuses of organization member accounts. */
  accountEnrollmentStatuses?: AccountEnrollmentStatus[];
  /**
   * The token to use to advance to the next page of account enrollment statuses. This value is null
   * when there are no more pages of account enrollment statuses to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnrollmentStatusesForOrganizationResponseSchema: Schema<GetEnrollmentStatusesForOrganizationResponse> =
  s.object<GetEnrollmentStatusesForOrganizationResponse>(
    {
      accountEnrollmentStatuses: s.optional(s.array(s.lazy(() => accountEnrollmentStatusSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
