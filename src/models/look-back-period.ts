import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of days the utilization metrics of the Amazon Web Services resource are analyzed. */
export const LookBackPeriod = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriod = (typeof LookBackPeriod)[keyof typeof LookBackPeriod] | (string & {});

export const lookBackPeriodSchema: EnumSchema<LookBackPeriod> = s.enumOf<LookBackPeriod>(LookBackPeriod);
