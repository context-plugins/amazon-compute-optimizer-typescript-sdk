import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameLambdaFunctionRecommendationFilterSchema,
  type NameLambdaFunctionRecommendationFilter,
} from "./name-lambda-function-recommendation-filter.js";

export type LambdaFunctionRecommendationFilter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification (for example, NotOptimized). Specify FindingReasonCode to return recommendations
   * with a specific finding reason code (for example, MemoryUnderprovisioned). You can filter your
   * Lambda function recommendations by tag:key and tag-key tags. A tag:key is a key and value
   * combination of a tag assigned to your Lambda function recommendations. Use the tag key in the
   * filter name and the tag value as the filter value. For example, to find all Lambda function
   * recommendations that have a tag with the ke
   */
  name?: NameLambdaFunctionRecommendationFilter;
  /**
   * The value of the filter. The valid values for this parameter are as follows, depending on what
   * you specify for the name parameter: Specify Optimized, NotOptimized, or Unavailable if you
   * specify the name parameter as Finding. Specify MemoryOverprovisioned, MemoryUnderprovisioned,
   * InsufficientData, or Inconclusive if you specify the name parameter as FindingReasonCode.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionRecommendationFilterSchema: Schema<LambdaFunctionRecommendationFilter> =
  s.object<LambdaFunctionRecommendationFilter>(
    {
      name: s.optional(s.lazy(() => nameLambdaFunctionRecommendationFilterSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
