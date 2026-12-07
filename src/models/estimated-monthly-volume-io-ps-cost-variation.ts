import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The projected level of variation in monthly I/O costs for the DB storage recommendation option.
 */
export const EstimatedMonthlyVolumeIoPsCostVariation = {
  None: "None",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type EstimatedMonthlyVolumeIoPsCostVariation =
  | (typeof EstimatedMonthlyVolumeIoPsCostVariation)[keyof typeof EstimatedMonthlyVolumeIoPsCostVariation]
  | (string & {});

export const estimatedMonthlyVolumeIoPsCostVariationSchema: EnumSchema<EstimatedMonthlyVolumeIoPsCostVariation> =
  s.enumOf<EstimatedMonthlyVolumeIoPsCostVariation>(EstimatedMonthlyVolumeIoPsCostVariation);
