import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaFunctionRecommendationSchema,
  type LambdaFunctionRecommendation,
} from "./lambda-function-recommendation.js";

export type GetLambdaFunctionRecommendationsResponse = {
  /**
   * The token to use to advance to the next page of function recommendations. This value is null
   * when there are no more pages of function recommendations to return.
   */
  nextToken?: string;
  /** An array of objects that describe function recommendations. */
  lambdaFunctionRecommendations?: LambdaFunctionRecommendation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLambdaFunctionRecommendationsResponseSchema: Schema<GetLambdaFunctionRecommendationsResponse> =
  s.object<GetLambdaFunctionRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      lambdaFunctionRecommendations: s.optional(s.array(s.lazy(() => lambdaFunctionRecommendationSchema))),
    },
    { additionalProperties: s.json() },
  );
