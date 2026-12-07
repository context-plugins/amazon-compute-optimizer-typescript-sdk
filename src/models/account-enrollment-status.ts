import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsComputeOptimizerAwsComputeOptimizerApiSchema,
  type StatusAwsComputeOptimizerAwsComputeOptimizerApi,
} from "./status-aws-compute-optimizer-aws-compute-optimizer-api.js";

export type AccountEnrollmentStatus = {
  /** The Amazon Web Services account ID. */
  accountId?: string;
  /** The account enrollment status. */
  status?: StatusAwsComputeOptimizerAwsComputeOptimizerApi;
  /**
   * The reason for the account enrollment status. For example, an account might show a status of
   * Pending because member accounts of an organization require more time to be enrolled in the
   * service.
   */
  statusReason?: string;
  /**
   * The Unix epoch timestamp, in seconds, of when the account enrollment status was last updated.
   */
  lastUpdatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountEnrollmentStatusSchema: Schema<AccountEnrollmentStatus> =
  s.object<AccountEnrollmentStatus>(
    {
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsComputeOptimizerAwsComputeOptimizerApiSchema)),
      statusReason: s.optional(s.string()),
      lastUpdatedTimestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
