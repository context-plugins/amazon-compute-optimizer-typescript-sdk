import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the savings estimation mode used for calculating savings opportunity. Only the account
 * manager or delegated administrator of your organization can activate this preference.
 */
export const SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi = {
  AfterDiscounts: "AfterDiscounts",
  BeforeDiscounts: "BeforeDiscounts",
} as const;
export type SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi =
  | (typeof SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi)[keyof typeof SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi]
  | (string & {});

export const savingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApiSchema: EnumSchema<SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi> =
  s.enumOf<SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi>(
    SavingsEstimationModeAwsComputeOptimizerAwsComputeOptimizerApi,
  );
