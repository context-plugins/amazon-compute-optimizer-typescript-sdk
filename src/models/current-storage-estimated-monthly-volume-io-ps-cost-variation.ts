import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The level of variation in monthly I/O costs for the current DB storage configuration. */
export const CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation = {
  None: "None",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation =
  | (typeof CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation)[keyof typeof CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation]
  | (string & {});

export const currentStorageEstimatedMonthlyVolumeIoPsCostVariationSchema: EnumSchema<CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation> =
  s.enumOf<CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation>(
    CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation,
  );
