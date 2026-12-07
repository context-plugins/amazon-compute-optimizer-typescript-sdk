import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource associated with the error. */
export const ResourceTypeIdleRecommendationError = {
  Ec2Instance: "EC2Instance",
  AutoScalingGroup: "AutoScalingGroup",
  EbsVolume: "EBSVolume",
  EcsService: "ECSService",
  RdsdbInstance: "RDSDBInstance",
  NatGateway: "NatGateway",
  DynamoDbTable: "DynamoDBTable",
  ElastiCacheCluster: "ElastiCacheCluster",
  MemoryDbCluster: "MemoryDBCluster",
  DocumentDbCluster: "DocumentDBCluster",
  WorkSpaces: "WorkSpaces",
  SageMakerEndpoint: "SageMakerEndpoint",
} as const;
export type ResourceTypeIdleRecommendationError =
  | (typeof ResourceTypeIdleRecommendationError)[keyof typeof ResourceTypeIdleRecommendationError]
  | (string & {});

export const resourceTypeIdleRecommendationErrorSchema: EnumSchema<ResourceTypeIdleRecommendationError> =
  s.enumOf<ResourceTypeIdleRecommendationError>(ResourceTypeIdleRecommendationError);
