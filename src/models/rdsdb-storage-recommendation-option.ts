import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbStorageConfigurationSchema, type DbStorageConfiguration } from "./db-storage-configuration.js";
import {
  estimatedMonthlyVolumeIoPsCostVariationSchema,
  type EstimatedMonthlyVolumeIoPsCostVariation,
} from "./estimated-monthly-volume-io-ps-cost-variation.js";
import {
  rdsStorageSavingsOpportunityAfterDiscountsSchema,
  type RdsStorageSavingsOpportunityAfterDiscounts,
} from "./rds-storage-savings-opportunity-after-discounts.js";
import { savingsOpportunitySchema, type SavingsOpportunity } from "./savings-opportunity.js";

export type RdsdbStorageRecommendationOption = {
  storageConfiguration?: DbStorageConfiguration;
  /** The rank identifier of the DB storage recommendation option. */
  rank?: number;
  savingsOpportunity?: SavingsOpportunity;
  savingsOpportunityAfterDiscounts?: RdsStorageSavingsOpportunityAfterDiscounts;
  /**
   * The projected level of variation in monthly I/O costs for the DB storage recommendation option.
   */
  estimatedMonthlyVolumeIoPsCostVariation?: EstimatedMonthlyVolumeIoPsCostVariation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsdbStorageRecommendationOptionSchema: Schema<RdsdbStorageRecommendationOption> =
  s.object<RdsdbStorageRecommendationOption>(
    {
      storageConfiguration: s.optional(s.lazy(() => dbStorageConfigurationSchema)),
      rank: s.optional(s.int()),
      savingsOpportunity: s.optional(s.lazy(() => savingsOpportunitySchema)),
      savingsOpportunityAfterDiscounts: s.optional(
        s.lazy(() => rdsStorageSavingsOpportunityAfterDiscountsSchema),
      ),
      estimatedMonthlyVolumeIoPsCostVariation: s.optional(
        s.lazy(() => estimatedMonthlyVolumeIoPsCostVariationSchema),
      ),
      _keysMap: {
        estimatedMonthlyVolumeIoPsCostVariation: "estimatedMonthlyVolumeIOPsCostVariation",
      },
    },
    { additionalProperties: s.json() },
  );
