import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The headroom value in percentage used for the specified metric parameter. The following lists the
 * valid values for CPU and memory utilization. CPU utilization: PERCENT_30 | PERCENT_20 | PERCENT_0
 * Memory utilization: PERCENT_30 | PERCENT_20 | PERCENT_10
 */
export const Headroom = {
  Percent30: "PERCENT_30",
  Percent20: "PERCENT_20",
  Percent10: "PERCENT_10",
  Percent0: "PERCENT_0",
} as const;
export type Headroom = (typeof Headroom)[keyof typeof Headroom] | (string & {});

export const headroomSchema: EnumSchema<Headroom> = s.enumOf<Headroom>(Headroom);
