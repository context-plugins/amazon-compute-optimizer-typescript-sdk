import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allocationStrategySchema, type AllocationStrategy } from "./allocation-strategy.js";
import { typeSchema, type Type } from "./type.js";

export type AutoScalingGroupConfiguration = {
  /** The desired capacity, or number of instances, for the EC2 Auto Scaling group. */
  desiredCapacity?: number;
  /** The minimum size, or minimum number of instances, for the EC2 Auto Scaling group. */
  minSize?: number;
  /** The maximum size, or maximum number of instances, for the EC2 Auto Scaling group. */
  maxSize?: number;
  /** The instance type for the EC2 Auto Scaling group. */
  instanceType?: string;
  /**
   * Describes the allocation strategy that the EC2 Auto Scaling group uses. This field is only
   * available for EC2 Auto Scaling groups with mixed instance types.
   */
  allocationStrategy?: AllocationStrategy;
  /**
   * Describes the projected percentage reduction in instance hours after adopting the recommended
   * configuration. This field is only available for EC2 Auto Scaling groups with scaling policies.
   */
  estimatedInstanceHourReductionPercentage?: number;
  /**
   * Describes whether the EC2 Auto Scaling group has a single instance type or a mixed instance
   * type configuration.
   */
  type?: Type;
  /** List the instance types within an EC2 Auto Scaling group that has mixed instance types. */
  mixedInstanceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupConfigurationSchema: Schema<AutoScalingGroupConfiguration> =
  s.object<AutoScalingGroupConfiguration>(
    {
      desiredCapacity: s.optional(s.int()),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      instanceType: s.optional(s.string()),
      allocationStrategy: s.optional(s.lazy(() => allocationStrategySchema)),
      estimatedInstanceHourReductionPercentage: s.optional(s.float64()),
      type: s.optional(s.lazy(() => typeSchema)),
      mixedInstanceTypes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
