import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The finding classification for an instance that runs on a license. Findings include:
 * InsufficentMetrics — When Compute Optimizer detects that your CloudWatch Application Insights
 * isn't enabled or is enabled with insufficient permissions. NotOptimized — When Compute Optimizer
 * detects that your EC2 infrastructure isn't using any of the SQL server license features you're
 * paying for, a license is considered not optimized. Optimized — When Compute Optimizer detects
 * that all specifications of your license meet the performance requirements of your workload.
 */
export const FindingLicenseRecommendation = {
  InsufficientMetrics: "InsufficientMetrics",
  Optimized: "Optimized",
  NotOptimized: "NotOptimized",
} as const;
export type FindingLicenseRecommendation =
  | (typeof FindingLicenseRecommendation)[keyof typeof FindingLicenseRecommendation]
  | (string & {});

export const findingLicenseRecommendationSchema: EnumSchema<FindingLicenseRecommendation> =
  s.enumOf<FindingLicenseRecommendation>(FindingLicenseRecommendation);
