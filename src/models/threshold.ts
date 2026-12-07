import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The threshold value used for the specified metric parameter. You can only specify the threshold
 * value for CPU utilization.
 */
export const Threshold = {
  P90: "P90",
  P95: "P95",
  P995: "P99_5",
} as const;
export type Threshold = (typeof Threshold)[keyof typeof Threshold] | (string & {});

export const thresholdSchema: EnumSchema<Threshold> = s.enumOf<Threshold>(Threshold);
