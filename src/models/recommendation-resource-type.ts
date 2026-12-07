import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type that the recommendation summary applies to. */
export const RecommendationResourceType = {
  Ec2Instance: "Ec2Instance",
  AutoScalingGroup: "AutoScalingGroup",
  EbsVolume: "EbsVolume",
  LambdaFunction: "LambdaFunction",
  EcsService: "EcsService",
  License: "License",
  RdsDbInstance: "RdsDBInstance",
  RdsDbInstanceStorage: "RdsDBInstanceStorage",
  AuroraDbClusterStorage: "AuroraDBClusterStorage",
  NatGateway: "NatGateway",
  DynamoDbTable: "DynamoDBTable",
  ElastiCacheCluster: "ElastiCacheCluster",
  MemoryDbCluster: "MemoryDBCluster",
  DocumentDbCluster: "DocumentDBCluster",
  WorkSpaces: "WorkSpaces",
  SageMakerEndpoint: "SageMakerEndpoint",
} as const;
export type RecommendationResourceType =
  | (typeof RecommendationResourceType)[keyof typeof RecommendationResourceType]
  | (string & {});

export const recommendationResourceTypeSchema: EnumSchema<RecommendationResourceType> =
  s.enumOf<RecommendationResourceType>(RecommendationResourceType);
