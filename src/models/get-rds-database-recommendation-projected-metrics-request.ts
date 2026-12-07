import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationPreferencesSchema,
  type RecommendationPreferences,
} from "./recommendation-preferences.js";
import { statSchema, type Stat } from "./stat.js";

export type GetRdsDatabaseRecommendationProjectedMetricsRequest = {
  /**
   * The ARN that identifies the Amazon Aurora or RDS database. The following is the format of the
   * ARN: arn:aws:rds:{region}:{accountId}:db:{resourceName}
   */
  resourceArn: string;
  /** The statistic of the projected metrics. */
  stat: Stat;
  /** The granularity, in seconds, of the projected metrics data points. */
  period: number;
  /** The timestamp of the first projected metrics data point to return. */
  startTime: Date;
  /** The timestamp of the last projected metrics data point to return. */
  endTime: Date;
  recommendationPreferences?: RecommendationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRdsDatabaseRecommendationProjectedMetricsRequestSchema: Schema<GetRdsDatabaseRecommendationProjectedMetricsRequest> =
  s.object<GetRdsDatabaseRecommendationProjectedMetricsRequest>(
    {
      resourceArn: s.string(),
      stat: statSchema,
      period: s.int(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      recommendationPreferences: s.optional(s.lazy(() => recommendationPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
