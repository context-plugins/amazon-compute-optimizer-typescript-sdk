import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportEc2InstanceRecommendations = {
  ComputeOptimizerServiceExportEc2InstanceRecommendations:
    "ComputeOptimizerService.ExportEC2InstanceRecommendations",
} as const;
export type XAmzTargetExportEc2InstanceRecommendations =
  | (typeof XAmzTargetExportEc2InstanceRecommendations)[keyof typeof XAmzTargetExportEc2InstanceRecommendations]
  | (string & {});

export const xAmzTargetExportEc2InstanceRecommendationsSchema: EnumSchema<XAmzTargetExportEc2InstanceRecommendations> =
  s.enumOf<XAmzTargetExportEc2InstanceRecommendations>(XAmzTargetExportEc2InstanceRecommendations);
