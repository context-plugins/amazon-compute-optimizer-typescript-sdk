import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaFunctionRecommendationFilterSchema,
  type LambdaFunctionRecommendationFilter,
} from "./lambda-function-recommendation-filter.js";

export type GetLambdaFunctionRecommendationsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the functions for which to return recommendations. You can
   * specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function
   * version suffix, Compute Optimizer will return recommendations for the latest ($LATEST) version
   * of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will
   * return recommendations for the specified function version. For more information about using
   * function versions, see Using versions in the Lambda Developer Guide.
   */
  functionArns?: string[];
  /**
   * The ID of the Amazon Web Services account for which to return function recommendations. If your
   * account is the management account of an organization, use this parameter to specify the member
   * account for which you want to return function recommendations. Only one account ID can be
   * specified per request.
   */
  accountIds?: string[];
  /**
   * An array of objects to specify a filter that returns a more specific list of function
   * recommendations.
   */
  filters?: LambdaFunctionRecommendationFilter[];
  /** The token to advance to the next page of function recommendations. */
  nextToken?: string;
  /**
   * The maximum number of function recommendations to return with a single request. To retrieve the
   * remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLambdaFunctionRecommendationsRequestSchema: Schema<GetLambdaFunctionRecommendationsRequest> =
  s.object<GetLambdaFunctionRecommendationsRequest>(
    {
      functionArns: s.optional(s.array(s.string())),
      accountIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => lambdaFunctionRecommendationFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
