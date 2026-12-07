import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the finding group for the idle resources. */
export const NameIdleSummary = {
  Idle: "Idle",
  Unattached: "Unattached",
  Unused: "Unused",
} as const;
export type NameIdleSummary = (typeof NameIdleSummary)[keyof typeof NameIdleSummary] | (string & {});

export const nameIdleSummarySchema: EnumSchema<NameIdleSummary> = s.enumOf<NameIdleSummary>(NameIdleSummary);
