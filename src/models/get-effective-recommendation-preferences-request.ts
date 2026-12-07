import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEffectiveRecommendationPreferencesRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource for which to confirm effective recommendation
   * preferences. Only EC2 instance and Auto Scaling group ARNs are currently supported.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEffectiveRecommendationPreferencesRequestSchema: Schema<GetEffectiveRecommendationPreferencesRequest> =
  s.object<GetEffectiveRecommendationPreferencesRequest>(
    {
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
