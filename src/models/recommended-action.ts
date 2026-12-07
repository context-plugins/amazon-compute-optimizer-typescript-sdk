import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  acoAutomationEstimatedMonthlySavingsSchema,
  type AcoAutomationEstimatedMonthlySavings,
} from "./aco-automation-estimated-monthly-savings.js";
import { acoAutomationTagSchema, type AcoAutomationTag } from "./aco-automation-tag.js";
import {
  recommendedActionTypeRecommendedActionSchema,
  type RecommendedActionTypeRecommendedAction,
} from "./recommended-action-type-recommended-action.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";
import {
  resourceTypeWithoutEc2InstanceSchema,
  type ResourceTypeWithoutEc2Instance,
} from "./resource-type-without-ec2-instance.js";

export type RecommendedAction = {
  /** The unique identifier of the recommended action. */
  recommendedActionId?: string;
  /** The Amazon Resource Name (ARN) of the resource that the recommendation applies to. */
  resourceArn?: string;
  /** The ID of the resource that the recommendation applies to. */
  resourceId?: string;
  /** The Amazon Web Services account ID that owns the resource. */
  accountId?: string;
  /** The Amazon Web Services Region where the resource is located. */
  region?: string;
  /** The type of resource being evaluated. */
  resourceType?: ResourceTypeWithoutEc2Instance;
  /** The number of days of historical data used to generate the recommendation. */
  lookBackPeriodInDays?: number;
  /** The type of action being recommended. */
  recommendedActionType?: RecommendedActionTypeRecommendedAction;
  /** A summary of the resource's current configuration. */
  currentResourceSummary?: string;
  /** Exactly one member is set. */
  currentResourceDetails?: ResourceDetails;
  /** A summary of the resource's recommended configuration. */
  recommendedResourceSummary?: string;
  /** Exactly one member is set. */
  recommendedResourceDetails?: ResourceDetails;
  /** Indicates whether implementing the recommended action requires a resource restart. */
  restartNeeded?: boolean;
  estimatedMonthlySavings?: AcoAutomationEstimatedMonthlySavings;
  /** The tags associated with the resource. */
  resourceTags?: AcoAutomationTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedActionSchema: Schema<RecommendedAction> = s.object<RecommendedAction>(
  {
    recommendedActionId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    region: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeWithoutEc2InstanceSchema)),
    lookBackPeriodInDays: s.optional(s.int()),
    recommendedActionType: s.optional(s.lazy(() => recommendedActionTypeRecommendedActionSchema)),
    currentResourceSummary: s.optional(s.string()),
    currentResourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
    recommendedResourceSummary: s.optional(s.string()),
    recommendedResourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
    restartNeeded: s.optional(s.boolean()),
    estimatedMonthlySavings: s.optional(s.lazy(() => acoAutomationEstimatedMonthlySavingsSchema)),
    resourceTags: s.optional(s.array(s.lazy(() => acoAutomationTagSchema))),
  },
  { additionalProperties: s.json() },
);
