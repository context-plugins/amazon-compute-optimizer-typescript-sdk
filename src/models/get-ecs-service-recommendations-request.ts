import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ecsServiceRecommendationFilterSchema,
  type EcsServiceRecommendationFilter,
} from "./ecs-service-recommendation-filter.js";

export type GetEcsServiceRecommendationsRequest = {
  /**
   * The ARN that identifies the Amazon ECS service. The following is the format of the ARN:
   * arn:aws:ecs:region:aws_account_id:service/cluster-name/service-name
   */
  serviceArns?: string[];
  /** The token to advance to the next page of Amazon ECS service recommendations. */
  nextToken?: string;
  /**
   * The maximum number of Amazon ECS service recommendations to return with a single request. To
   * retrieve the remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of Amazon ECS service
   * recommendations.
   */
  filters?: EcsServiceRecommendationFilter[];
  /**
   * Return the Amazon ECS service recommendations to the specified Amazon Web Services account IDs.
   * If your account is the management account or the delegated administrator of an organization,
   * use this parameter to return the Amazon ECS service recommendations to specific member
   * accounts. You can only specify one account ID per request.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEcsServiceRecommendationsRequestSchema: Schema<GetEcsServiceRecommendationsRequest> =
  s.object<GetEcsServiceRecommendationsRequest>(
    {
      serviceArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => ecsServiceRecommendationFilterSchema))),
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
