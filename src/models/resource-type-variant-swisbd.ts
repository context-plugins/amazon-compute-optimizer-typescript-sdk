import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The target resource type of the recommendation preference to create. The Ec2Instance option
 * encompasses standalone instances and instances that are part of Auto Scaling groups. The
 * AutoScalingGroup option encompasses only instances that are part of an Auto Scaling group.
 */
export const ResourceTypeVariantSwisbd = {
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
export type ResourceTypeVariantSwisbd =
  | (typeof ResourceTypeVariantSwisbd)[keyof typeof ResourceTypeVariantSwisbd]
  | (string & {});

export const resourceTypeVariantSwisbdSchema: EnumSchema<ResourceTypeVariantSwisbd> =
  s.enumOf<ResourceTypeVariantSwisbd>(ResourceTypeVariantSwisbd);
