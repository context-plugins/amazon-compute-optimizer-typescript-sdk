import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the allocation strategy that the EC2 Auto Scaling group uses. This field is only
 * available for EC2 Auto Scaling groups with mixed instance types.
 */
export const AllocationStrategy = {
  Prioritized: "Prioritized",
  LowestPrice: "LowestPrice",
} as const;
export type AllocationStrategy = (typeof AllocationStrategy)[keyof typeof AllocationStrategy] | (string & {});

export const allocationStrategySchema: EnumSchema<AllocationStrategy> =
  s.enumOf<AllocationStrategy>(AllocationStrategy);
