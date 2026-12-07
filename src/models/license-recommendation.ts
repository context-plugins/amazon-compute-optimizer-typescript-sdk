import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  findingLicenseRecommendationSchema,
  type FindingLicenseRecommendation,
} from "./finding-license-recommendation.js";
import {
  findingReasonCodeAwsComputeOptimizerOperationsApiSchema,
  type FindingReasonCodeAwsComputeOptimizerOperationsApi,
} from "./finding-reason-code-aws-compute-optimizer-operations-api.js";
import { licenseConfigurationSchema, type LicenseConfiguration } from "./license-configuration.js";
import {
  licenseRecommendationOptionSchema,
  type LicenseRecommendationOption,
} from "./license-recommendation-option.js";
import { tagSchema, type Tag } from "./tag.js";

export type LicenseRecommendation = {
  /** The ARN that identifies the Amazon EC2 instance. */
  resourceArn?: string;
  /** The Amazon Web Services account ID of the license. */
  accountId?: string;
  currentLicenseConfiguration?: LicenseConfiguration;
  /**
   * The number of days for which utilization metrics were analyzed for an instance that runs on a
   * license.
   */
  lookbackPeriodInDays?: number;
  /** The timestamp of when the license recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The finding classification for an instance that runs on a license. Findings include:
   * InsufficentMetrics — When Compute Optimizer detects that your CloudWatch Application Insights
   * isn't enabled or is enabled with insufficient permissions. NotOptimized — When Compute
   * Optimizer detects that your EC2 infrastructure isn't using any of the SQL server license
   * features you're paying for, a license is considered not optimized. Optimized — When Compute
   * Optimizer detects that all specifications of your license meet the performance requirements of
   * your workload.
   */
  finding?: FindingLicenseRecommendation;
  /**
   * The reason for the finding classification for an instance that runs on a license. Finding
   * reason codes include: Optimized — All specifications of your license meet the performance
   * requirements of your workload. LicenseOverprovisioned — A license is considered
   * over-provisioned when your license can be downgraded while still meeting the performance
   * requirements of your workload. InvalidCloudwatchApplicationInsights — CloudWatch Application
   * Insights isn't configured properly. CloudwatchApplicationInsightsError — There is a CloudWatch
   * Application Insights error.
   */
  findingReasonCodes?: FindingReasonCodeAwsComputeOptimizerOperationsApi[];
  /** An array of objects that describe the license recommendation options. */
  licenseRecommendationOptions?: LicenseRecommendationOption[];
  /** A list of tags assigned to an EC2 instance. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseRecommendationSchema: Schema<LicenseRecommendation> = s.object<LicenseRecommendation>(
  {
    resourceArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    currentLicenseConfiguration: s.optional(s.lazy(() => licenseConfigurationSchema)),
    lookbackPeriodInDays: s.optional(s.float64()),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    finding: s.optional(s.lazy(() => findingLicenseRecommendationSchema)),
    findingReasonCodes: s.optional(
      s.array(s.lazy(() => findingReasonCodeAwsComputeOptimizerOperationsApiSchema)),
    ),
    licenseRecommendationOptions: s.optional(s.array(s.lazy(() => licenseRecommendationOptionSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
