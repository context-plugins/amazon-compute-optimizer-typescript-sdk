import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsFilterSchema, type EbsFilter } from "./ebs-filter.js";

export type GetEbsVolumeRecommendationsRequest = {
  /** The Amazon Resource Name (ARN) of the volumes for which to return recommendations. */
  volumeArns?: string[];
  /** The token to advance to the next page of volume recommendations. */
  nextToken?: string;
  /**
   * The maximum number of volume recommendations to return with a single request. To retrieve the
   * remaining results, make another request with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An array of objects to specify a filter that returns a more specific list of volume
   * recommendations.
   */
  filters?: EbsFilter[];
  /**
   * The ID of the Amazon Web Services account for which to return volume recommendations. If your
   * account is the management account of an organization, use this parameter to specify the member
   * account for which you want to return volume recommendations. Only one account ID can be
   * specified per request.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEbsVolumeRecommendationsRequestSchema: Schema<GetEbsVolumeRecommendationsRequest> =
  s.object<GetEbsVolumeRecommendationsRequest>(
    {
      volumeArns: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => ebsFilterSchema))),
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
