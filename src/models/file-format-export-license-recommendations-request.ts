import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the export file. A CSV file is the only export format currently supported. */
export const FileFormatExportLicenseRecommendationsRequest = {
  Csv: "Csv",
} as const;
export type FileFormatExportLicenseRecommendationsRequest =
  | (typeof FileFormatExportLicenseRecommendationsRequest)[keyof typeof FileFormatExportLicenseRecommendationsRequest]
  | (string & {});

export const fileFormatExportLicenseRecommendationsRequestSchema: EnumSchema<FileFormatExportLicenseRecommendationsRequest> =
  s.enumOf<FileFormatExportLicenseRecommendationsRequest>(FileFormatExportLicenseRecommendationsRequest);
