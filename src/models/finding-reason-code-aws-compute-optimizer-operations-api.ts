import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FindingReasonCodeAwsComputeOptimizerOperationsApi = {
  InvalidCloudWatchApplicationInsightsSetup: "InvalidCloudWatchApplicationInsightsSetup",
  CloudWatchApplicationInsightsError: "CloudWatchApplicationInsightsError",
  LicenseOverprovisioned: "LicenseOverprovisioned",
  Optimized: "Optimized",
} as const;
export type FindingReasonCodeAwsComputeOptimizerOperationsApi =
  | (typeof FindingReasonCodeAwsComputeOptimizerOperationsApi)[keyof typeof FindingReasonCodeAwsComputeOptimizerOperationsApi]
  | (string & {});

export const findingReasonCodeAwsComputeOptimizerOperationsApiSchema: EnumSchema<FindingReasonCodeAwsComputeOptimizerOperationsApi> =
  s.enumOf<FindingReasonCodeAwsComputeOptimizerOperationsApi>(
    FindingReasonCodeAwsComputeOptimizerOperationsApi,
  );
