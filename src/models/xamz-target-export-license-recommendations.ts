import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportLicenseRecommendations = {
  ComputeOptimizerServiceExportLicenseRecommendations: "ComputeOptimizerService.ExportLicenseRecommendations",
} as const;
export type XAmzTargetExportLicenseRecommendations =
  | (typeof XAmzTargetExportLicenseRecommendations)[keyof typeof XAmzTargetExportLicenseRecommendations]
  | (string & {});

export const xAmzTargetExportLicenseRecommendationsSchema: EnumSchema<XAmzTargetExportLicenseRecommendations> =
  s.enumOf<XAmzTargetExportLicenseRecommendations>(XAmzTargetExportLicenseRecommendations);
