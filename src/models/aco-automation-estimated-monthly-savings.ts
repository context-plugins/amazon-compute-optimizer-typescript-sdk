import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsEstimationModeSchema, type SavingsEstimationMode } from "./savings-estimation-mode.js";

export type AcoAutomationEstimatedMonthlySavings = {
  /** The currency of the estimated savings. */
  currency: string;
  /** The estimated monthly savings before applying any discounts. */
  beforeDiscountSavings: number;
  /** The estimated monthly savings after applying any discounts. */
  afterDiscountSavings: number;
  /** The mode used to calculate savings, either BeforeDiscount or AfterDiscount. */
  savingsEstimationMode: SavingsEstimationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acoAutomationEstimatedMonthlySavingsSchema: Schema<AcoAutomationEstimatedMonthlySavings> =
  s.object<AcoAutomationEstimatedMonthlySavings>(
    {
      currency: s.string(),
      beforeDiscountSavings: s.float64(),
      afterDiscountSavings: s.float64(),
      savingsEstimationMode: savingsEstimationModeSchema,
    },
    { additionalProperties: s.json() },
  );
