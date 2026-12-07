import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEnrollmentConfiguration = {
  ComputeOptimizerAutomationServiceGetEnrollmentConfiguration:
    "ComputeOptimizerAutomationService.GetEnrollmentConfiguration",
} as const;
export type XAmzTargetGetEnrollmentConfiguration =
  | (typeof XAmzTargetGetEnrollmentConfiguration)[keyof typeof XAmzTargetGetEnrollmentConfiguration]
  | (string & {});

export const xAmzTargetGetEnrollmentConfigurationSchema: EnumSchema<XAmzTargetGetEnrollmentConfiguration> =
  s.enumOf<XAmzTargetGetEnrollmentConfiguration>(XAmzTargetGetEnrollmentConfiguration);
