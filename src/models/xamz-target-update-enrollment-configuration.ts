import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEnrollmentConfiguration = {
  ComputeOptimizerAutomationServiceUpdateEnrollmentConfiguration:
    "ComputeOptimizerAutomationService.UpdateEnrollmentConfiguration",
} as const;
export type XAmzTargetUpdateEnrollmentConfiguration =
  | (typeof XAmzTargetUpdateEnrollmentConfiguration)[keyof typeof XAmzTargetUpdateEnrollmentConfiguration]
  | (string & {});

export const xAmzTargetUpdateEnrollmentConfigurationSchema: EnumSchema<XAmzTargetUpdateEnrollmentConfiguration> =
  s.enumOf<XAmzTargetUpdateEnrollmentConfiguration>(XAmzTargetUpdateEnrollmentConfiguration);
