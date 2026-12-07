import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameLicenseRecommendationFilterSchema,
  type NameLicenseRecommendationFilter,
} from "./name-license-recommendation-filter.js";

export type LicenseRecommendationFilter = {
  /**
   * The name of the filter. Specify Finding to return recommendations with a specific finding
   * classification. Specify FindingReasonCode to return recommendations with a specific finding
   * reason code. You can filter your license recommendations by tag:key and tag-key tags. A tag:key
   * is a key and value combination of a tag assigned to your license recommendations. Use the tag
   * key in the filter name and the tag value as the filter value. For example, to find all license
   * recommendations that have a tag with the key of Owner and the value of TeamA, specify tag:Owner
   * for the filter name and TeamA for the
   */
  name?: NameLicenseRecommendationFilter;
  /**
   * The value of the filter. The valid values for this parameter are as follows, depending on what
   * you specify for the name parameter: If you specify the name parameter as Finding, then specify
   * Optimized, NotOptimized, or InsufficentMetrics. If you specify the name parameter as
   * FindingReasonCode, then specify Optimized, LicenseOverprovisioned,
   * InvalidCloudwatchApplicationInsights, or CloudwatchApplicationInsightsError.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseRecommendationFilterSchema: Schema<LicenseRecommendationFilter> =
  s.object<LicenseRecommendationFilter>(
    {
      name: s.optional(s.lazy(() => nameLicenseRecommendationFilterSchema)),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
