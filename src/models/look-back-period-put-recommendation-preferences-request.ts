import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The preference to control the number of days the utilization metrics of the Amazon Web Services
 * resource are analyzed. When this preference isn't specified, we use the default value DAYS_14.
 * You can only set this preference for the Amazon EC2 instance, Auto Scaling group, Amazon EBS
 * volume, Amazon ECS service on Fargate, Amazon RDS DB instance, and Aurora DB cluster storage
 * resource types. Lookback period preferences for Amazon EC2 instances, Amazon EBS volumes, Amazon
 * ECS services, Amazon RDS DB instances, and Aurora DB cluster storage resource types can be set at
 * the organization, account, a
 */
export const LookBackPeriodPutRecommendationPreferencesRequest = {
  Days14: "DAYS_14",
  Days32: "DAYS_32",
  Days93: "DAYS_93",
} as const;
export type LookBackPeriodPutRecommendationPreferencesRequest =
  | (typeof LookBackPeriodPutRecommendationPreferencesRequest)[keyof typeof LookBackPeriodPutRecommendationPreferencesRequest]
  | (string & {});

export const lookBackPeriodPutRecommendationPreferencesRequestSchema: EnumSchema<LookBackPeriodPutRecommendationPreferencesRequest> =
  s.enumOf<LookBackPeriodPutRecommendationPreferencesRequest>(
    LookBackPeriodPutRecommendationPreferencesRequest,
  );
