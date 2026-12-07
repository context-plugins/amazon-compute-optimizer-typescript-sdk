import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dimension values to sort the recommendations. */
export const Dimension = {
  SavingsValue: "SavingsValue",
  SavingsValueAfterDiscount: "SavingsValueAfterDiscount",
} as const;
export type Dimension = (typeof Dimension)[keyof typeof Dimension] | (string & {});

export const dimensionSchema: EnumSchema<Dimension> = s.enumOf<Dimension>(Dimension);
