import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statSchema, type Stat } from "./stat.js";

export type GetEcsServiceRecommendationProjectedMetricsRequest = {
  /**
   * The ARN that identifies the Amazon ECS service. The following is the format of the ARN:
   * arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name
   */
  serviceArn: string;
  /** The statistic of the projected metrics. */
  stat: Stat;
  /** The granularity, in seconds, of the projected metrics data points. */
  period: number;
  /** The timestamp of the first projected metrics data point to return. */
  startTime: Date;
  /** The timestamp of the last projected metrics data point to return. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEcsServiceRecommendationProjectedMetricsRequestSchema: Schema<GetEcsServiceRecommendationProjectedMetricsRequest> =
  s.object<GetEcsServiceRecommendationProjectedMetricsRequest>(
    {
      serviceArn: s.string(),
      stat: statSchema,
      period: s.int(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
