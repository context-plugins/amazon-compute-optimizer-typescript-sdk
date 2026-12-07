import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type of the recommendation source. */
export const RecommendationSourceType = {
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
export type RecommendationSourceType =
  | (typeof RecommendationSourceType)[keyof typeof RecommendationSourceType]
  | (string & {});

export const recommendationSourceTypeSchema: EnumSchema<RecommendationSourceType> =
  s.enumOf<RecommendationSourceType>(RecommendationSourceType);
