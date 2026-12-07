import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The risk of the current Auto Scaling group not meeting the performance needs of its workloads.
 * The higher the risk, the more likely the current Auto Scaling group configuration has
 * insufficient capacity and cannot meet workload requirements.
 */
export const CurrentPerformanceRisk = {
  VeryLow: "VeryLow",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type CurrentPerformanceRisk =
  | (typeof CurrentPerformanceRisk)[keyof typeof CurrentPerformanceRisk]
  | (string & {});

export const currentPerformanceRiskSchema: EnumSchema<CurrentPerformanceRisk> =
  s.enumOf<CurrentPerformanceRisk>(CurrentPerformanceRisk);
