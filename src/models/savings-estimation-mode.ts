import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode used to calculate savings, either BeforeDiscount or AfterDiscount. */
export const SavingsEstimationMode = {
  BeforeDiscount: "BeforeDiscount",
  AfterDiscount: "AfterDiscount",
} as const;
export type SavingsEstimationMode =
  | (typeof SavingsEstimationMode)[keyof typeof SavingsEstimationMode]
  | (string & {});

export const savingsEstimationModeSchema: EnumSchema<SavingsEstimationMode> =
  s.enumOf<SavingsEstimationMode>(SavingsEstimationMode);
