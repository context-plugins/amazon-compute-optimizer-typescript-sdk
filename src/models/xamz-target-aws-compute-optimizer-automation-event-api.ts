import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsComputeOptimizerAutomationEventApi = {
  ComputeOptimizerAutomationServiceGetAutomationEvent: "ComputeOptimizerAutomationService.GetAutomationEvent",
} as const;
export type XAmzTargetAwsComputeOptimizerAutomationEventApi =
  | (typeof XAmzTargetAwsComputeOptimizerAutomationEventApi)[keyof typeof XAmzTargetAwsComputeOptimizerAutomationEventApi]
  | (string & {});

export const xAmzTargetAwsComputeOptimizerAutomationEventApiSchema: EnumSchema<XAmzTargetAwsComputeOptimizerAutomationEventApi> =
  s.enumOf<XAmzTargetAwsComputeOptimizerAutomationEventApi>(XAmzTargetAwsComputeOptimizerAutomationEventApi);
