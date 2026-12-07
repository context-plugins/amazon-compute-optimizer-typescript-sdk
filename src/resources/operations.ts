import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsComputeOptimizerOperationsApiSchema,
  type XAmzTargetAwsComputeOptimizerOperationsApi,
} from "../models/xamz-target-aws-compute-optimizer-operations-api.js";
import {
  xAmzTargetExportIdleRecommendationsSchema,
  type XAmzTargetExportIdleRecommendations,
} from "../models/xamz-target-export-idle-recommendations.js";
import {
  xAmzTargetExportLicenseRecommendationsSchema,
  type XAmzTargetExportLicenseRecommendations,
} from "../models/xamz-target-export-license-recommendations.js";
import {
  xAmzTargetExportRdsDatabaseRecommendationsSchema,
  type XAmzTargetExportRdsDatabaseRecommendations,
} from "../models/xamz-target-export-rds-database-recommendations.js";
import {
  xAmzTargetGetEnrollmentConfigurationSchema,
  type XAmzTargetGetEnrollmentConfiguration,
} from "../models/xamz-target-get-enrollment-configuration.js";
import {
  xAmzTargetGetIdleRecommendationsSchema,
  type XAmzTargetGetIdleRecommendations,
} from "../models/xamz-target-get-idle-recommendations.js";
import {
  xAmzTargetGetLicenseRecommendationsSchema,
  type XAmzTargetGetLicenseRecommendations,
} from "../models/xamz-target-get-license-recommendations.js";
import {
  xAmzTargetGetRdsDatabaseRecommendationProjectedMetricsSchema,
  type XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics,
} from "../models/xamz-target-get-rds-database-recommendation-projected-metrics.js";
import {
  xAmzTargetGetRdsDatabaseRecommendationsSchema,
  type XAmzTargetGetRdsDatabaseRecommendations,
} from "../models/xamz-target-get-rds-database-recommendations.js";
import {
  xAmzTargetListAutomationEventStepsSchema,
  type XAmzTargetListAutomationEventSteps,
} from "../models/xamz-target-list-automation-event-steps.js";
import {
  xAmzTargetListAutomationEventSummariesSchema,
  type XAmzTargetListAutomationEventSummaries,
} from "../models/xamz-target-list-automation-event-summaries.js";
import {
  xAmzTargetListAutomationRulePreviewSummariesSchema,
  type XAmzTargetListAutomationRulePreviewSummaries,
} from "../models/xamz-target-list-automation-rule-preview-summaries.js";
import {
  xAmzTargetListAutomationRulePreviewSchema,
  type XAmzTargetListAutomationRulePreview,
} from "../models/xamz-target-list-automation-rule-preview.js";
import {
  xAmzTargetListRecommendedActionSummariesSchema,
  type XAmzTargetListRecommendedActionSummaries,
} from "../models/xamz-target-list-recommended-action-summaries.js";
import {
  xAmzTargetListRecommendedActionsSchema,
  type XAmzTargetListRecommendedActions,
} from "../models/xamz-target-list-recommended-actions.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateEnrollmentConfigurationSchema,
  type XAmzTargetUpdateEnrollmentConfiguration,
} from "../models/xamz-target-update-enrollment-configuration.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Export Idle Recommendations
   *
   * @remarks
   * Export optimization recommendations for your idle resources. Recommendations are exported in a
   * comma-separated values (CSV) file, and its metadata in a JavaScript Object Notation (JSON)
   * file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For
   * more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can
   * have only one idle resource export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportIdleRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportIdleRecommendations(
    request: Operations.ExportIdleRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExportIdleRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportIdleRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportIdleRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ExportIdleRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export License Recommendations
   *
   * @remarks
   * Export optimization recommendations for your licenses. Recommendations are exported in a
   * comma-separated values (CSV) file, and its metadata in a JavaScript Object Notation (JSON)
   * file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For
   * more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can
   * have only one license export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportLicenseRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportLicenseRecommendations(
    request: Operations.ExportLicenseRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExportLicenseRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportLicenseRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportLicenseRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ExportLicenseRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export RDSDatabase Recommendations
   *
   * @remarks
   * Export optimization recommendations for your Amazon Aurora and Amazon Relational Database
   * Service (Amazon RDS) databases. Recommendations are exported in a comma-separated values (CSV)
   * file, and its metadata in a JavaScript Object Notation (JSON) file, to an existing Amazon
   * Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting
   * Recommendations in the Compute Optimizer User Guide. You can have only one Amazon Aurora or RDS
   * export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExportRdsDatabaseRecommendationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportRdsDatabaseRecommendations(
    request: Operations.ExportRdsDatabaseRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExportRdsDatabaseRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportRDSDatabaseRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportRdsDatabaseRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ExportRdsDatabaseRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get Enrollment Configuration
   *
   * @remarks
   * Retrieves the current enrollment configuration for Compute Optimizer Automation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEnrollmentConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEnrollmentConfiguration(
    request: Operations.GetEnrollmentConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEnrollmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEnrollmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEnrollmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEnrollmentConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Idle Recommendations
   *
   * @remarks
   * Returns idle resource recommendations. Compute Optimizer generates recommendations for idle
   * resources that meet a specific set of requirements. For more information, see Resource
   * requirements in the Compute Optimizer User Guide
   *
   * @returns Success
   *
   * @throws {@link Operations.GetIdleRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdleRecommendations(
    request: Operations.GetIdleRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetIdleRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi("/#GetIdleRecommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetIdleRecommendationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetIdleRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get License Recommendations
   *
   * @remarks
   * Returns license recommendations for Amazon EC2 instances that run on a specific license.
   * Compute Optimizer generates recommendations for licenses that meet a specific set of
   * requirements. For more information, see the Supported resources and requirements in the Compute
   * Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLicenseRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseRecommendations(
    request: Operations.GetLicenseRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLicenseRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetLicenseRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLicenseRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLicenseRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get RDSDatabase Recommendation Projected Metrics
   *
   * @remarks
   * Returns the projected metrics of Aurora and RDS database recommendations.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRdsDatabaseRecommendationProjectedMetricsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRdsDatabaseRecommendationProjectedMetrics(
    request: Operations.GetRdsDatabaseRecommendationProjectedMetricsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRdsDatabaseRecommendationProjectedMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetRDSDatabaseRecommendationProjectedMetrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRdsDatabaseRecommendationProjectedMetricsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRdsDatabaseRecommendationProjectedMetricsError,
      },
      options,
    );
  }

  /**
   * Get RDSDatabase Recommendations
   *
   * @remarks
   * Returns Amazon Aurora and RDS database recommendations. Compute Optimizer generates
   * recommendations for Amazon Aurora and RDS databases that meet a specific set of requirements.
   * For more information, see the Supported resources and requirements in the Compute Optimizer
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRdsDatabaseRecommendationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRdsDatabaseRecommendations(
    request: Operations.GetRdsDatabaseRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRdsDatabaseRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetRDSDatabaseRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRdsDatabaseRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRdsDatabaseRecommendationsError,
      },
      options,
    );
  }

  /**
   * List Automation Event Steps
   *
   * @remarks
   * Lists the steps for a specific automation event. You can only list steps for events created
   * within the past year.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAutomationEventStepsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationEventSteps(
    request: Operations.ListAutomationEventStepsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAutomationEventStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationEventSteps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAutomationEventStepsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAutomationEventStepsError,
      },
      options,
    );
  }

  /**
   * List Automation Event Summaries
   *
   * @remarks
   * Provides a summary of automation events based on specified filters. Only events created within
   * the past year will be included in the summary.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAutomationEventSummariesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationEventSummaries(
    request: Operations.ListAutomationEventSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAutomationEventSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationEventSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAutomationEventSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAutomationEventSummariesError,
      },
      options,
    );
  }

  /**
   * List Automation Rule Preview
   *
   * @remarks
   * Returns a preview of the recommended actions that match your Automation rule's configuration
   * and criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAutomationRulePreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationRulePreview(
    request: Operations.ListAutomationRulePreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAutomationRulePreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationRulePreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAutomationRulePreviewSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAutomationRulePreviewError,
      },
      options,
    );
  }

  /**
   * List Automation Rule Preview Summaries
   *
   * @remarks
   * Returns a summary of the recommended actions that match your rule preview configuration and
   * criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAutomationRulePreviewSummariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationRulePreviewSummaries(
    request: Operations.ListAutomationRulePreviewSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAutomationRulePreviewSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationRulePreviewSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAutomationRulePreviewSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAutomationRulePreviewSummariesError,
      },
      options,
    );
  }

  /**
   * List Recommended Action Summaries
   *
   * @remarks
   * Provides a summary of recommended actions based on specified filters. Management accounts and
   * delegated administrators can retrieve recommended actions that include associated member
   * accounts. You can associate a member account using AssociateAccounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecommendedActionSummariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRecommendedActionSummaries(
    request: Operations.ListRecommendedActionSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRecommendedActionSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRecommendedActionSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListRecommendedActionSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRecommendedActionSummariesError,
      },
      options,
    );
  }

  /**
   * List Recommended Actions
   *
   * @remarks
   * Lists the recommended actions based that match specified filters. Management accounts and
   * delegated administrators can retrieve recommended actions that include associated member
   * accounts. You can associate a member account using AssociateAccounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecommendedActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRecommendedActions(
    request: Operations.ListRecommendedActionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRecommendedActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRecommendedActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRecommendedActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRecommendedActionsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags for a specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Rollback Automation Event
   *
   * @remarks
   * Initiates a rollback for a completed automation event. Management accounts and delegated
   * administrators can only initiate a rollback for events belonging to associated member accounts.
   * You can associate a member account using AssociateAccounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.RollbackAutomationEventError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rollbackAutomationEvent(
    request: Operations.RollbackAutomationEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RollbackAutomationEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RollbackAutomationEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsComputeOptimizerOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RollbackAutomationEventError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds tags to the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Enrollment Configuration
   *
   * @remarks
   * Updates your account’s Compute Optimizer Automation enrollment configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateEnrollmentConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEnrollmentConfiguration(
    request: Operations.UpdateEnrollmentConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateEnrollmentConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEnrollmentConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateEnrollmentConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateEnrollmentConfigurationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ExportIdleRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportIdleRecommendations;
  };

  export class ExportIdleRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportIdleRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportLicenseRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportLicenseRecommendations;
  };

  export class ExportLicenseRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportLicenseRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportRdsDatabaseRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportRdsDatabaseRecommendations;
  };

  export class ExportRdsDatabaseRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportRdsDatabaseRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEnrollmentConfigurationRequest = {
    xAmzTarget: XAmzTargetGetEnrollmentConfiguration;
  };

  export class GetEnrollmentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnrollmentConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetIdleRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetIdleRecommendations;
  };

  export class GetIdleRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdleRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetLicenseRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetLicenseRecommendations;
  };

  export class GetLicenseRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetRdsDatabaseRecommendationProjectedMetricsRequestParams = {
    xAmzTarget: XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics;
  };

  export class GetRdsDatabaseRecommendationProjectedMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRdsDatabaseRecommendationProjectedMetricsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetRdsDatabaseRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetRdsDatabaseRecommendations;
  };

  export class GetRdsDatabaseRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRdsDatabaseRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationEventStepsRequestParams = {
    xAmzTarget: XAmzTargetListAutomationEventSteps;
  };

  export class ListAutomationEventStepsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationEventStepsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationEventSummariesRequestParams = {
    xAmzTarget: XAmzTargetListAutomationEventSummaries;
  };

  export class ListAutomationEventSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationEventSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationRulePreviewRequestParams = {
    xAmzTarget: XAmzTargetListAutomationRulePreview;
  };

  export class ListAutomationRulePreviewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationRulePreviewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationRulePreviewSummariesRequestParams = {
    xAmzTarget: XAmzTargetListAutomationRulePreviewSummaries;
  };

  export class ListAutomationRulePreviewSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationRulePreviewSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListRecommendedActionSummariesRequestParams = {
    xAmzTarget: XAmzTargetListRecommendedActionSummaries;
  };

  export class ListRecommendedActionSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendedActionSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListRecommendedActionsRequestParams = {
    xAmzTarget: XAmzTargetListRecommendedActions;
  };

  export class ListRecommendedActionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendedActionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RollbackAutomationEventRequestParams = {
    xAmzTarget: XAmzTargetAwsComputeOptimizerOperationsApi;
  };

  export class RollbackAutomationEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RollbackAutomationEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEnrollmentConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateEnrollmentConfiguration;
  };

  export class UpdateEnrollmentConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnrollmentConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
