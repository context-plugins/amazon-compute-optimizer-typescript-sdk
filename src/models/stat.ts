import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic of the projected metrics. */
export const Stat = {
  Maximum: "Maximum",
  Average: "Average",
} as const;
export type Stat = (typeof Stat)[keyof typeof Stat] | (string & {});

export const statSchema: EnumSchema<Stat> = s.enumOf<Stat>(Stat);
