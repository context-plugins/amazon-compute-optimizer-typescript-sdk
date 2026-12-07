import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEnrollmentStatusesForOrganization = {
  ComputeOptimizerServiceGetEnrollmentStatusesForOrganization:
    "ComputeOptimizerService.GetEnrollmentStatusesForOrganization",
} as const;
export type XAmzTargetGetEnrollmentStatusesForOrganization =
  | (typeof XAmzTargetGetEnrollmentStatusesForOrganization)[keyof typeof XAmzTargetGetEnrollmentStatusesForOrganization]
  | (string & {});

export const xAmzTargetGetEnrollmentStatusesForOrganizationSchema: EnumSchema<XAmzTargetGetEnrollmentStatusesForOrganization> =
  s.enumOf<XAmzTargetGetEnrollmentStatusesForOrganization>(XAmzTargetGetEnrollmentStatusesForOrganization);
