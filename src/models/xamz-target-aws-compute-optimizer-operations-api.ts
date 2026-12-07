import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsComputeOptimizerOperationsApi = {
  ComputeOptimizerAutomationServiceRollbackAutomationEvent:
    "ComputeOptimizerAutomationService.RollbackAutomationEvent",
} as const;
export type XAmzTargetAwsComputeOptimizerOperationsApi =
  | (typeof XAmzTargetAwsComputeOptimizerOperationsApi)[keyof typeof XAmzTargetAwsComputeOptimizerOperationsApi]
  | (string & {});

export const xAmzTargetAwsComputeOptimizerOperationsApiSchema: EnumSchema<XAmzTargetAwsComputeOptimizerOperationsApi> =
  s.enumOf<XAmzTargetAwsComputeOptimizerOperationsApi>(XAmzTargetAwsComputeOptimizerOperationsApi);
