import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRecommendedActions = {
  ComputeOptimizerAutomationServiceListRecommendedActions:
    "ComputeOptimizerAutomationService.ListRecommendedActions",
} as const;
export type XAmzTargetListRecommendedActions =
  | (typeof XAmzTargetListRecommendedActions)[keyof typeof XAmzTargetListRecommendedActions]
  | (string & {});

export const xAmzTargetListRecommendedActionsSchema: EnumSchema<XAmzTargetListRecommendedActions> =
  s.enumOf<XAmzTargetListRecommendedActions>(XAmzTargetListRecommendedActions);
