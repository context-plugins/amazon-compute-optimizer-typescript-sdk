import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentPerformanceRiskLambdaFunctionRecommendationSchema,
  type CurrentPerformanceRiskLambdaFunctionRecommendation,
} from "./current-performance-risk-lambda-function-recommendation.js";
import {
  findingLambdaFunctionRecommendationSchema,
  type FindingLambdaFunctionRecommendation,
} from "./finding-lambda-function-recommendation.js";
import {
  findingReasonCodeLambdaFunctionRecommendationSchema,
  type FindingReasonCodeLambdaFunctionRecommendation,
} from "./finding-reason-code-lambda-function-recommendation.js";
import {
  lambdaEffectiveRecommendationPreferencesSchema,
  type LambdaEffectiveRecommendationPreferences,
} from "./lambda-effective-recommendation-preferences.js";
import {
  lambdaFunctionMemoryRecommendationOptionSchema,
  type LambdaFunctionMemoryRecommendationOption,
} from "./lambda-function-memory-recommendation-option.js";
import {
  lambdaFunctionUtilizationMetricSchema,
  type LambdaFunctionUtilizationMetric,
} from "./lambda-function-utilization-metric.js";
import { tagSchema, type Tag } from "./tag.js";

export type LambdaFunctionRecommendation = {
  /** The Amazon Resource Name (ARN) of the current function. */
  functionArn?: string;
  /** The version number of the current function. */
  functionVersion?: string;
  /** The Amazon Web Services account ID of the function. */
  accountId?: string;
  /** The amount of memory, in MB, that's allocated to the current function. */
  currentMemorySize?: number;
  /** The number of times your function code was applied during the look-back period. */
  numberOfInvocations?: number;
  /** An array of objects that describe the utilization metrics of the function. */
  utilizationMetrics?: LambdaFunctionUtilizationMetric[];
  /** The number of days for which utilization metrics were analyzed for the function. */
  lookbackPeriodInDays?: number;
  /** The timestamp of when the function recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /**
   * The finding classification of the function. Findings for functions include: Optimized — The
   * function is correctly provisioned to run your workload based on its current configuration and
   * its utilization history. This finding classification does not include finding reason codes.
   * NotOptimized — The function is performing at a higher level (over-provisioned) or at a lower
   * level (under-provisioned) than required for your workload because its current configuration is
   * not optimal. Over-provisioned resources might lead to unnecessary infrastructure cost, and
   * under-provisioned resources might lead to p
   */
  finding?: FindingLambdaFunctionRecommendation;
  /**
   * The reason for the finding classification of the function. Functions that have a finding
   * classification of Optimized don't have a finding reason code. Finding reason codes for
   * functions include: MemoryOverprovisioned — The function is over-provisioned when its memory
   * configuration can be sized down while still meeting the performance requirements of your
   * workload. An over-provisioned function might lead to unnecessary infrastructure cost. This
   * finding reason code is part of the NotOptimized finding classification. MemoryUnderprovisioned
   * — The function is under-provisioned when its memory confi
   */
  findingReasonCodes?: FindingReasonCodeLambdaFunctionRecommendation[];
  /**
   * An array of objects that describe the memory configuration recommendation options for the
   * function.
   */
  memorySizeRecommendationOptions?: LambdaFunctionMemoryRecommendationOption[];
  /**
   * The risk of the current Lambda function not meeting the performance needs of its workloads. The
   * higher the risk, the more likely the current Lambda function requires more memory.
   */
  currentPerformanceRisk?: CurrentPerformanceRiskLambdaFunctionRecommendation;
  effectiveRecommendationPreferences?: LambdaEffectiveRecommendationPreferences;
  /** A list of tags assigned to your Lambda function recommendations. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionRecommendationSchema: Schema<LambdaFunctionRecommendation> =
  s.object<LambdaFunctionRecommendation>(
    {
      functionArn: s.optional(s.string()),
      functionVersion: s.optional(s.string()),
      accountId: s.optional(s.string()),
      currentMemorySize: s.optional(s.int()),
      numberOfInvocations: s.optional(s.int()),
      utilizationMetrics: s.optional(s.array(s.lazy(() => lambdaFunctionUtilizationMetricSchema))),
      lookbackPeriodInDays: s.optional(s.float64()),
      lastRefreshTimestamp: s.optional(s.dateTime()),
      finding: s.optional(s.lazy(() => findingLambdaFunctionRecommendationSchema)),
      findingReasonCodes: s.optional(
        s.array(s.lazy(() => findingReasonCodeLambdaFunctionRecommendationSchema)),
      ),
      memorySizeRecommendationOptions: s.optional(
        s.array(s.lazy(() => lambdaFunctionMemoryRecommendationOptionSchema)),
      ),
      currentPerformanceRisk: s.optional(
        s.lazy(() => currentPerformanceRiskLambdaFunctionRecommendationSchema),
      ),
      effectiveRecommendationPreferences: s.optional(
        s.lazy(() => lambdaEffectiveRecommendationPreferencesSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
