import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantNqedlnSchema, type StatusVariantNqedln } from "./status-variant-nqedln.js";

export type UpdateEnrollmentStatusResponse = {
  /** The enrollment status of the account. */
  status?: StatusVariantNqedln;
  /**
   * The reason for the enrollment status of the account. For example, an account might show a
   * status of Pending because member accounts of an organization require more time to be enrolled
   * in the service.
   */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentStatusResponseSchema: Schema<UpdateEnrollmentStatusResponse> =
  s.object<UpdateEnrollmentStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusVariantNqedlnSchema)),
      statusReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
