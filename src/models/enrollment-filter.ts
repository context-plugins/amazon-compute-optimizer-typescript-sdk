import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameEnrollmentFilterSchema, type NameEnrollmentFilter } from "./name-enrollment-filter.js";

export type EnrollmentFilter = {
  /**
   * The name of the filter. Specify Status to return accounts with a specific enrollment status
   * (for example, Active).
   */
  name?: NameEnrollmentFilter;
  /** The value of the filter. The valid values are Active, Inactive, Pending, and Failed. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrollmentFilterSchema: Schema<EnrollmentFilter> = s.object<EnrollmentFilter>(
  {
    name: s.optional(s.lazy(() => nameEnrollmentFilterSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
