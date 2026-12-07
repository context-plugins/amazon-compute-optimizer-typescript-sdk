import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type of the exported recommendations. */
export const ResourceTypeRecommendationExportJob = {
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
export type ResourceTypeRecommendationExportJob =
  | (typeof ResourceTypeRecommendationExportJob)[keyof typeof ResourceTypeRecommendationExportJob]
  | (string & {});

export const resourceTypeRecommendationExportJobSchema: EnumSchema<ResourceTypeRecommendationExportJob> =
  s.enumOf<ResourceTypeRecommendationExportJob>(ResourceTypeRecommendationExportJob);
