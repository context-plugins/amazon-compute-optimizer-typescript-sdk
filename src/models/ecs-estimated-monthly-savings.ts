import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";

export type EcsEstimatedMonthlySavings = {
  /** The currency of the estimated monthly savings. */
  currency?: Currency;
  /** The value of the estimated monthly savings for Amazon ECS services. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsEstimatedMonthlySavingsSchema: Schema<EcsEstimatedMonthlySavings> =
  s.object<EcsEstimatedMonthlySavings>(
    {
      currency: s.optional(s.lazy(() => currencySchema)),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
