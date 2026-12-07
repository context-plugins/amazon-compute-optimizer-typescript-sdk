import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";

export type RdsStorageEstimatedMonthlySavings = {
  /** The currency of the estimated monthly savings. */
  currency?: Currency;
  /** The value of the estimated monthly savings for DB instance storage. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsStorageEstimatedMonthlySavingsSchema: Schema<RdsStorageEstimatedMonthlySavings> =
  s.object<RdsStorageEstimatedMonthlySavings>(
    {
      currency: s.optional(s.lazy(() => currencySchema)),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
