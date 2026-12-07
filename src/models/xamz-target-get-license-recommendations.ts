import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLicenseRecommendations = {
  ComputeOptimizerServiceGetLicenseRecommendations: "ComputeOptimizerService.GetLicenseRecommendations",
} as const;
export type XAmzTargetGetLicenseRecommendations =
  | (typeof XAmzTargetGetLicenseRecommendations)[keyof typeof XAmzTargetGetLicenseRecommendations]
  | (string & {});

export const xAmzTargetGetLicenseRecommendationsSchema: EnumSchema<XAmzTargetGetLicenseRecommendations> =
  s.enumOf<XAmzTargetGetLicenseRecommendations>(XAmzTargetGetLicenseRecommendations);
