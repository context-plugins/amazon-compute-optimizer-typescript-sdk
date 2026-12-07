import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the filter. Specify Finding to return recommendations with a specific finding
 * classification. Specify FindingReasonCode to return recommendations with a specific finding
 * reason code. You can filter your license recommendations by tag:key and tag-key tags. A tag:key
 * is a key and value combination of a tag assigned to your license recommendations. Use the tag key
 * in the filter name and the tag value as the filter value. For example, to find all license
 * recommendations that have a tag with the key of Owner and the value of TeamA, specify tag:Owner
 * for the filter name and TeamA for the
 */
export const NameLicenseRecommendationFilter = {
  Finding: "Finding",
  FindingReasonCode: "FindingReasonCode",
  LicenseName: "LicenseName",
} as const;
export type NameLicenseRecommendationFilter =
  | (typeof NameLicenseRecommendationFilter)[keyof typeof NameLicenseRecommendationFilter]
  | (string & {});

export const nameLicenseRecommendationFilterSchema: EnumSchema<NameLicenseRecommendationFilter> =
  s.enumOf<NameLicenseRecommendationFilter>(NameLicenseRecommendationFilter);
