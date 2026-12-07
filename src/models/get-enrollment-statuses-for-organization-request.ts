import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrollmentFilterSchema, type EnrollmentFilter } from "./enrollment-filter.js";

export type GetEnrollmentStatusesForOrganizationRequest = {
  /**
   * An array of objects to specify a filter that returns a more specific list of account enrollment
   * statuses.
   */
  filters?: EnrollmentFilter[];
  /** The token to advance to the next page of account enrollment statuses. */
  nextToken?: string;
  /**
   * The maximum number of account enrollment statuses to return with a single request. You can
   * specify up to 100 statuses to return with each request. To retrieve the remaining results, make
   * another request with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnrollmentStatusesForOrganizationRequestSchema: Schema<GetEnrollmentStatusesForOrganizationRequest> =
  s.object<GetEnrollmentStatusesForOrganizationRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => enrollmentFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
