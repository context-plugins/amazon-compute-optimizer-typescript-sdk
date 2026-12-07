import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes whether the EC2 Auto Scaling group has a single instance type or a mixed instance type
 * configuration.
 */
export const Type = {
  SingleInstanceType: "SingleInstanceType",
  MixedInstanceTypes: "MixedInstanceTypes",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
