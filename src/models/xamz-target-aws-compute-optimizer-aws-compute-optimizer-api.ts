import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi = {
  ComputeOptimizerServiceDeleteRecommendationPreferences:
    "ComputeOptimizerService.DeleteRecommendationPreferences",
} as const;
export type XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi =
  | (typeof XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi)[keyof typeof XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi]
  | (string & {});

export const xAmzTargetAwsComputeOptimizerAwsComputeOptimizerApiSchema: EnumSchema<XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi> =
  s.enumOf<XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi>(
    XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi,
  );
