import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The performance risk for the current DB instance. */
export const CurrentInstancePerformanceRisk = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentInstancePerformanceRisk =
  | (typeof CurrentInstancePerformanceRisk)[keyof typeof CurrentInstancePerformanceRisk]
  | (string & {});

export const currentInstancePerformanceRiskSchema: EnumSchema<CurrentInstancePerformanceRisk> =
  s.enumOf<CurrentInstancePerformanceRisk>(CurrentInstancePerformanceRisk);
