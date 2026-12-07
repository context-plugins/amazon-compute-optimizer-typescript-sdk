import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEnrollmentStatus = {
  ComputeOptimizerServiceGetEnrollmentStatus: "ComputeOptimizerService.GetEnrollmentStatus",
} as const;
export type XAmzTargetGetEnrollmentStatus =
  | (typeof XAmzTargetGetEnrollmentStatus)[keyof typeof XAmzTargetGetEnrollmentStatus]
  | (string & {});

export const xAmzTargetGetEnrollmentStatusSchema: EnumSchema<XAmzTargetGetEnrollmentStatus> =
  s.enumOf<XAmzTargetGetEnrollmentStatus>(XAmzTargetGetEnrollmentStatus);
