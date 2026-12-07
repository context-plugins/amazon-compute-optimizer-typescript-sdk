import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getRecommendationErrorSchema, type GetRecommendationError } from "./get-recommendation-error.js";
import { licenseRecommendationSchema, type LicenseRecommendation } from "./license-recommendation.js";

export type GetLicenseRecommendationsResponse = {
  /** The token to use to advance to the next page of license recommendations. */
  nextToken?: string;
  /** An array of objects that describe license recommendations. */
  licenseRecommendations?: LicenseRecommendation[];
  /** An array of objects that describe errors of the request. */
  errors?: GetRecommendationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseRecommendationsResponseSchema: Schema<GetLicenseRecommendationsResponse> =
  s.object<GetLicenseRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      licenseRecommendations: s.optional(s.array(s.lazy(() => licenseRecommendationSchema))),
      errors: s.optional(s.array(s.lazy(() => getRecommendationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
