import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Status to return accounts with a specific enrollment status (for
 * example, Active).
 */
export const NameEnrollmentFilter = {
  Status: "Status",
} as const;
export type NameEnrollmentFilter =
  | (typeof NameEnrollmentFilter)[keyof typeof NameEnrollmentFilter]
  | (string & {});

export const nameEnrollmentFilterSchema: EnumSchema<NameEnrollmentFilter> =
  s.enumOf<NameEnrollmentFilter>(NameEnrollmentFilter);
