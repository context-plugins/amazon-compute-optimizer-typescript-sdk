import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Finding to return recommendations with a specific finding
 * classification (for example, NotOptimized). Specify FindingReasonCode to return recommendations
 * with a specific finding reason code (for example, MemoryUnderprovisioned). You can filter your
 * Lambda function recommendations by tag:key and tag-key tags. A tag:key is a key and value
 * combination of a tag assigned to your Lambda function recommendations. Use the tag key in the
 * filter name and the tag value as the filter value. For example, to find all Lambda function
 * recommendations that have a tag with the ke
 */
export const NameLambdaFunctionRecommendationFilter = {
  Finding: "Finding",
  FindingReasonCode: "FindingReasonCode",
} as const;
export type NameLambdaFunctionRecommendationFilter =
  | (typeof NameLambdaFunctionRecommendationFilter)[keyof typeof NameLambdaFunctionRecommendationFilter]
  | (string & {});

export const nameLambdaFunctionRecommendationFilterSchema: EnumSchema<NameLambdaFunctionRecommendationFilter> =
  s.enumOf<NameLambdaFunctionRecommendationFilter>(NameLambdaFunctionRecommendationFilter);
