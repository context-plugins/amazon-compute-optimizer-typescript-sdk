import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";
import { rdsdbRecommendationSchema, type RdsdbRecommendation } from "./rdsdb-recommendation.js";

export type GetRdsDatabaseRecommendationsResponse = {
  /** The token to advance to the next page of Amazon Aurora and RDS database recommendations. */
  nextToken?: string;
  /** An array of objects that describe the Amazon Aurora and RDS database recommendations. */
  rdsDbRecommendations?: RdsdbRecommendation[];
  /** An array of objects that describe errors of the request. */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRdsDatabaseRecommendationsResponseSchema: Schema<GetRdsDatabaseRecommendationsResponse> =
  s.object<GetRdsDatabaseRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      rdsDbRecommendations: s.optional(s.array(s.lazy(() => rdsdbRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
      _keysMap: {
        rdsDbRecommendations: "rdsDBRecommendations",
      },
    },
    { additionalProperties: s.json() },
  );
