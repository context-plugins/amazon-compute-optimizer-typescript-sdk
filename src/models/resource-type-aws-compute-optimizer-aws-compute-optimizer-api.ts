import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The target resource type of the recommendation preference to delete. The Ec2Instance option
 * encompasses standalone instances and instances that are part of Auto Scaling groups. The
 * AutoScalingGroup option encompasses only instances that are part of an Auto Scaling group.
 */
export const ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi = {
  Ec2Instance: "Ec2Instance",
  AutoScalingGroup: "AutoScalingGroup",
  EbsVolume: "EbsVolume",
  LambdaFunction: "LambdaFunction",
  NotApplicable: "NotApplicable",
  EcsService: "EcsService",
  License: "License",
  RdsDbInstance: "RdsDBInstance",
  AuroraDbClusterStorage: "AuroraDBClusterStorage",
  Idle: "Idle",
} as const;
export type ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi =
  | (typeof ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi)[keyof typeof ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi]
  | (string & {});

export const resourceTypeAwsComputeOptimizerAwsComputeOptimizerApiSchema: EnumSchema<ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi> =
  s.enumOf<ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi>(
    ResourceTypeAwsComputeOptimizerAwsComputeOptimizerApi,
  );
