import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the
 * generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then
 * Compute Optimizer doesn’t generate CPU size recommendations. The Auto Scaling configuration
 * methods include: TARGET_TRACKING_SCALING_CPU — If the Amazon ECS service is configured to use
 * target scaling on CPU, Compute Optimizer doesn't generate CPU recommendations.
 * TARGET_TRACKING_SCALING_MEMORY — If the Amazon ECS service is configured to use target scaling on
 * memory, Compute Optimizer doesn't generate memory
 */
export const AutoScalingConfiguration = {
  TargetTrackingScalingCpu: "TargetTrackingScalingCpu",
  TargetTrackingScalingMemory: "TargetTrackingScalingMemory",
} as const;
export type AutoScalingConfiguration =
  | (typeof AutoScalingConfiguration)[keyof typeof AutoScalingConfiguration]
  | (string & {});

export const autoScalingConfigurationSchema: EnumSchema<AutoScalingConfiguration> =
  s.enumOf<AutoScalingConfiguration>(AutoScalingConfiguration);
