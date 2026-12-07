import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The finding classification of the recommendation. */
export const NameSummary = {
  Underprovisioned: "Underprovisioned",
  Overprovisioned: "Overprovisioned",
  Optimized: "Optimized",
  NotOptimized: "NotOptimized",
} as const;
export type NameSummary = (typeof NameSummary)[keyof typeof NameSummary] | (string & {});

export const nameSummarySchema: EnumSchema<NameSummary> = s.enumOf<NameSummary>(NameSummary);
