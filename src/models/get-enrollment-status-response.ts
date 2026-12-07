import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantNqedlnSchema, type StatusVariantNqedln } from "./status-variant-nqedln.js";

export type GetEnrollmentStatusResponse = {
  /** The enrollment status of the account. */
  status?: StatusVariantNqedln;
  /**
   * The reason for the enrollment status of the account. For example, an account might show a
   * status of Pending because member accounts of an organization require more time to be enrolled
   * in the service.
   */
  statusReason?: string;
  /**
   * Confirms the enrollment status of member accounts of the organization, if the account is a
   * management account of an organization.
   */
  memberAccountsEnrolled?: boolean;
  /**
   * The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.
   */
  lastUpdatedTimestamp?: Date;
  /**
   * The count of organization member accounts that are opted in to the service, if your account is
   * an organization management account.
   */
  numberOfMemberAccountsOptedIn?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnrollmentStatusResponseSchema: Schema<GetEnrollmentStatusResponse> =
  s.object<GetEnrollmentStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusVariantNqedlnSchema)),
      statusReason: s.optional(s.string()),
      memberAccountsEnrolled: s.optional(s.boolean()),
      lastUpdatedTimestamp: s.optional(s.dateTime()),
      numberOfMemberAccountsOptedIn: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
