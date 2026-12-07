import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEnrollmentStatus = {
  ComputeOptimizerServiceUpdateEnrollmentStatus: "ComputeOptimizerService.UpdateEnrollmentStatus",
} as const;
export type XAmzTargetUpdateEnrollmentStatus =
  | (typeof XAmzTargetUpdateEnrollmentStatus)[keyof typeof XAmzTargetUpdateEnrollmentStatus]
  | (string & {});

export const xAmzTargetUpdateEnrollmentStatusSchema: EnumSchema<XAmzTargetUpdateEnrollmentStatus> =
  s.enumOf<XAmzTargetUpdateEnrollmentStatus>(XAmzTargetUpdateEnrollmentStatus);
