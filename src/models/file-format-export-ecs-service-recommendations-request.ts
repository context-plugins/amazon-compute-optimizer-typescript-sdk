import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the export file. The CSV file is the only export file format currently supported.
 */
export const FileFormatExportEcsServiceRecommendationsRequest = {
  Csv: "Csv",
} as const;
export type FileFormatExportEcsServiceRecommendationsRequest =
  | (typeof FileFormatExportEcsServiceRecommendationsRequest)[keyof typeof FileFormatExportEcsServiceRecommendationsRequest]
  | (string & {});

export const fileFormatExportEcsServiceRecommendationsRequestSchema: EnumSchema<FileFormatExportEcsServiceRecommendationsRequest> =
  s.enumOf<FileFormatExportEcsServiceRecommendationsRequest>(
    FileFormatExportEcsServiceRecommendationsRequest,
  );
