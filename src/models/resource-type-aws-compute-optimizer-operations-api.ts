import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource that is idle. */
export const ResourceTypeAwsComputeOptimizerOperationsApi = {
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
export type ResourceTypeAwsComputeOptimizerOperationsApi =
  | (typeof ResourceTypeAwsComputeOptimizerOperationsApi)[keyof typeof ResourceTypeAwsComputeOptimizerOperationsApi]
  | (string & {});

export const resourceTypeAwsComputeOptimizerOperationsApiSchema: EnumSchema<ResourceTypeAwsComputeOptimizerOperationsApi> =
  s.enumOf<ResourceTypeAwsComputeOptimizerOperationsApi>(ResourceTypeAwsComputeOptimizerOperationsApi);
