import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the export job. */
export const StatusRecommendationExportJob = {
  Queued: "Queued",
  InProgress: "InProgress",
  Complete: "Complete",
  Failed: "Failed",
} as const;
export type StatusRecommendationExportJob =
  | (typeof StatusRecommendationExportJob)[keyof typeof StatusRecommendationExportJob]
  | (string & {});

export const statusRecommendationExportJobSchema: EnumSchema<StatusRecommendationExportJob> =
  s.enumOf<StatusRecommendationExportJob>(StatusRecommendationExportJob);
