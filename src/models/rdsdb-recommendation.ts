import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentInstancePerformanceRiskSchema,
  type CurrentInstancePerformanceRisk,
} from "./current-instance-performance-risk.js";
import {
  currentStorageEstimatedMonthlyVolumeIoPsCostVariationSchema,
  type CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation,
} from "./current-storage-estimated-monthly-volume-io-ps-cost-variation.js";
import { dbStorageConfigurationSchema, type DbStorageConfiguration } from "./db-storage-configuration.js";
import {
  idleAwsComputeOptimizerOperationsApiSchema,
  type IdleAwsComputeOptimizerOperationsApi,
} from "./idle-aws-compute-optimizer-operations-api.js";
import {
  instanceFindingReasonCodeSchema,
  type InstanceFindingReasonCode,
} from "./instance-finding-reason-code.js";
import { instanceFindingSchema, type InstanceFinding } from "./instance-finding.js";
import {
  rdsEffectiveRecommendationPreferencesSchema,
  type RdsEffectiveRecommendationPreferences,
} from "./rds-effective-recommendation-preferences.js";
import {
  rdsdbInstanceRecommendationOptionSchema,
  type RdsdbInstanceRecommendationOption,
} from "./rdsdb-instance-recommendation-option.js";
import {
  rdsdbStorageRecommendationOptionSchema,
  type RdsdbStorageRecommendationOption,
} from "./rdsdb-storage-recommendation-option.js";
import { rdsdbUtilizationMetricSchema, type RdsdbUtilizationMetric } from "./rdsdb-utilization-metric.js";
import {
  storageFindingReasonCodeSchema,
  type StorageFindingReasonCode,
} from "./storage-finding-reason-code.js";
import { storageFindingSchema, type StorageFinding } from "./storage-finding.js";
import { tagSchema, type Tag } from "./tag.js";

export type RdsdbRecommendation = {
  /**
   * The ARN of the current Amazon Aurora or RDS database. The following is the format of the ARN:
   * arn:aws:rds:{region}:{accountId}:db:{resourceName}
   */
  resourceArn?: string;
  /** The Amazon Web Services account ID of the Amazon Aurora or RDS database. */
  accountId?: string;
  /** The engine of the DB instance. */
  engine?: string;
  /** The database engine version. */
  engineVersion?: string;
  /** The promotion tier for the Aurora instance. */
  promotionTier?: number;
  /** The DB instance class of the current Aurora or RDS DB instance. */
  currentDbInstanceClass?: string;
  currentStorageConfiguration?: DbStorageConfiguration;
  /** The identifier for DB cluster. */
  dbClusterIdentifier?: string;
  /** This indicates if the DB instance is idle or not. */
  idle?: IdleAwsComputeOptimizerOperationsApi;
  /**
   * The finding classification of an Amazon Aurora and RDS DB instance. For more information about
   * finding classifications, see Finding classifications for Aurora and RDS databases in the
   * Compute Optimizer User Guide.
   */
  instanceFinding?: InstanceFinding;
  /**
   * The finding classification of Amazon RDS DB instance storage. For more information about
   * finding classifications, see Finding classifications for Aurora and RDS databases in the
   * Compute Optimizer User Guide.
   */
  storageFinding?: StorageFinding;
  /** The reason for the finding classification of a DB instance. */
  instanceFindingReasonCodes?: InstanceFindingReasonCode[];
  /** The performance risk for the current DB instance. */
  currentInstancePerformanceRisk?: CurrentInstancePerformanceRisk;
  /** The level of variation in monthly I/O costs for the current DB storage configuration. */
  currentStorageEstimatedMonthlyVolumeIoPsCostVariation?: CurrentStorageEstimatedMonthlyVolumeIoPsCostVariation;
  /** The reason for the finding classification of RDS DB instance storage. */
  storageFindingReasonCodes?: StorageFindingReasonCode[];
  /** An array of objects that describe the recommendation options for the RDS DB instance. */
  instanceRecommendationOptions?: RdsdbInstanceRecommendationOption[];
  /** An array of objects that describe the recommendation options for DB instance storage. */
  storageRecommendationOptions?: RdsdbStorageRecommendationOption[];
  /** An array of objects that describe the utilization metrics of the DB instance. */
  utilizationMetrics?: RdsdbUtilizationMetric[];
  effectiveRecommendationPreferences?: RdsEffectiveRecommendationPreferences;
  /** The number of days the DB instance utilization metrics were analyzed. */
  lookbackPeriodInDays?: number;
  /** The timestamp of when the DB instance recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /** A list of tags assigned to your DB instance recommendations. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsdbRecommendationSchema: Schema<RdsdbRecommendation> = s.object<RdsdbRecommendation>(
  {
    resourceArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    promotionTier: s.optional(s.int()),
    currentDbInstanceClass: s.optional(s.string()),
    currentStorageConfiguration: s.optional(s.lazy(() => dbStorageConfigurationSchema)),
    dbClusterIdentifier: s.optional(s.string()),
    idle: s.optional(s.lazy(() => idleAwsComputeOptimizerOperationsApiSchema)),
    instanceFinding: s.optional(s.lazy(() => instanceFindingSchema)),
    storageFinding: s.optional(s.lazy(() => storageFindingSchema)),
    instanceFindingReasonCodes: s.optional(s.array(s.lazy(() => instanceFindingReasonCodeSchema))),
    currentInstancePerformanceRisk: s.optional(s.lazy(() => currentInstancePerformanceRiskSchema)),
    currentStorageEstimatedMonthlyVolumeIoPsCostVariation: s.optional(
      s.lazy(() => currentStorageEstimatedMonthlyVolumeIoPsCostVariationSchema),
    ),
    storageFindingReasonCodes: s.optional(s.array(s.lazy(() => storageFindingReasonCodeSchema))),
    instanceRecommendationOptions: s.optional(s.array(s.lazy(() => rdsdbInstanceRecommendationOptionSchema))),
    storageRecommendationOptions: s.optional(s.array(s.lazy(() => rdsdbStorageRecommendationOptionSchema))),
    utilizationMetrics: s.optional(s.array(s.lazy(() => rdsdbUtilizationMetricSchema))),
    effectiveRecommendationPreferences: s.optional(s.lazy(() => rdsEffectiveRecommendationPreferencesSchema)),
    lookbackPeriodInDays: s.optional(s.float64()),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      currentDbInstanceClass: "currentDBInstanceClass",
      currentStorageEstimatedMonthlyVolumeIoPsCostVariation:
        "currentStorageEstimatedMonthlyVolumeIOPsCostVariation",
    },
  },
  { additionalProperties: s.json() },
);
