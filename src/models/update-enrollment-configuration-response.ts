import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateEnrollmentConfigurationResponseSchema,
  type StatusUpdateEnrollmentConfigurationResponse,
} from "./status-update-enrollment-configuration-response.js";

export type UpdateEnrollmentConfigurationResponse = {
  /** The updated enrollment status. */
  status: StatusUpdateEnrollmentConfigurationResponse;
  /** The reason for the updated enrollment status. */
  statusReason?: string;
  /** The timestamp when the enrollment configuration was last updated. */
  lastUpdatedTimestamp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnrollmentConfigurationResponseSchema: Schema<UpdateEnrollmentConfigurationResponse> =
  s.object<UpdateEnrollmentConfigurationResponse>(
    {
      status: statusUpdateEnrollmentConfigurationResponseSchema,
      statusReason: s.optional(s.string()),
      lastUpdatedTimestamp: s.string(),
    },
    { additionalProperties: s.json() },
  );
