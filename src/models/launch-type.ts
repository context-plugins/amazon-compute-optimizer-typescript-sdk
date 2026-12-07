import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The launch type the Amazon ECS service is using. Compute Optimizer only supports the Fargate
 * launch type.
 */
export const LaunchType = {
  Ec2: "EC2",
  Fargate: "Fargate",
} as const;
export type LaunchType = (typeof LaunchType)[keyof typeof LaunchType] | (string & {});

export const launchTypeSchema: EnumSchema<LaunchType> = s.enumOf<LaunchType>(LaunchType);
