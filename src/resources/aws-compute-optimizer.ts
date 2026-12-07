import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsComputeOptimizerAwsComputeOptimizerApiSchema,
  type XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi,
} from "../models/xamz-target-aws-compute-optimizer-aws-compute-optimizer-api.js";
import {
  xAmzTargetDescribeRecommendationExportJobsSchema,
  type XAmzTargetDescribeRecommendationExportJobs,
} from "../models/xamz-target-describe-recommendation-export-jobs.js";
import {
  xAmzTargetExportAutoScalingGroupRecommendationsSchema,
  type XAmzTargetExportAutoScalingGroupRecommendations,
} from "../models/xamz-target-export-auto-scaling-group-recommendations.js";
import {
  xAmzTargetExportEbsVolumeRecommendationsSchema,
  type XAmzTargetExportEbsVolumeRecommendations,
} from "../models/xamz-target-export-ebs-volume-recommendations.js";
import {
  xAmzTargetExportEc2InstanceRecommendationsSchema,
  type XAmzTargetExportEc2InstanceRecommendations,
} from "../models/xamz-target-export-ec2-instance-recommendations.js";
import {
  xAmzTargetExportEcsServiceRecommendationsSchema,
  type XAmzTargetExportEcsServiceRecommendations,
} from "../models/xamz-target-export-ecs-service-recommendations.js";
import {
  xAmzTargetExportLambdaFunctionRecommendationsSchema,
  type XAmzTargetExportLambdaFunctionRecommendations,
} from "../models/xamz-target-export-lambda-function-recommendations.js";
import {
  xAmzTargetGetAutoScalingGroupRecommendationsSchema,
  type XAmzTargetGetAutoScalingGroupRecommendations,
} from "../models/xamz-target-get-auto-scaling-group-recommendations.js";
import {
  xAmzTargetGetEbsVolumeRecommendationsSchema,
  type XAmzTargetGetEbsVolumeRecommendations,
} from "../models/xamz-target-get-ebs-volume-recommendations.js";
import {
  xAmzTargetGetEc2InstanceRecommendationsSchema,
  type XAmzTargetGetEc2InstanceRecommendations,
} from "../models/xamz-target-get-ec2-instance-recommendations.js";
import {
  xAmzTargetGetEc2RecommendationProjectedMetricsSchema,
  type XAmzTargetGetEc2RecommendationProjectedMetrics,
} from "../models/xamz-target-get-ec2-recommendation-projected-metrics.js";
import {
  xAmzTargetGetEcsServiceRecommendationProjectedMetricsSchema,
  type XAmzTargetGetEcsServiceRecommendationProjectedMetrics,
} from "../models/xamz-target-get-ecs-service-recommendation-projected-metrics.js";
import {
  xAmzTargetGetEcsServiceRecommendationsSchema,
  type XAmzTargetGetEcsServiceRecommendations,
} from "../models/xamz-target-get-ecs-service-recommendations.js";
import {
  xAmzTargetGetEffectiveRecommendationPreferencesSchema,
  type XAmzTargetGetEffectiveRecommendationPreferences,
} from "../models/xamz-target-get-effective-recommendation-preferences.js";
import {
  xAmzTargetGetEnrollmentStatusSchema,
  type XAmzTargetGetEnrollmentStatus,
} from "../models/xamz-target-get-enrollment-status.js";
import {
  xAmzTargetGetEnrollmentStatusesForOrganizationSchema,
  type XAmzTargetGetEnrollmentStatusesForOrganization,
} from "../models/xamz-target-get-enrollment-statuses-for-organization.js";
import {
  xAmzTargetGetLambdaFunctionRecommendationsSchema,
  type XAmzTargetGetLambdaFunctionRecommendations,
} from "../models/xamz-target-get-lambda-function-recommendations.js";
import {
  xAmzTargetGetRecommendationPreferencesSchema,
  type XAmzTargetGetRecommendationPreferences,
} from "../models/xamz-target-get-recommendation-preferences.js";
import {
  xAmzTargetGetRecommendationSummariesSchema,
  type XAmzTargetGetRecommendationSummaries,
} from "../models/xamz-target-get-recommendation-summaries.js";
import {
  xAmzTargetPutRecommendationPreferencesSchema,
  type XAmzTargetPutRecommendationPreferences,
} from "../models/xamz-target-put-recommendation-preferences.js";
import {
  xAmzTargetUpdateEnrollmentStatusSchema,
  type XAmzTargetUpdateEnrollmentStatus,
} from "../models/xamz-target-update-enrollment-status.js";
import type { Servers } from "../servers.js";

export class AwsComputeOptimizer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Recommendation Preferences
   *
   * @remarks
   * Deletes a recommendation preference, such as enhanced infrastructure metrics. For more
   * information, see Activating enhanced infrastructure metrics in the Compute Optimizer User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.DeleteRecommendationPreferencesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRecommendationPreferences(
    request: AwsComputeOptimizer.DeleteRecommendationPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.DeleteRecommendationPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#DeleteRecommendationPreferences",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsComputeOptimizerAwsComputeOptimizerApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.DeleteRecommendationPreferencesError,
      },
      options,
    );
  }

  /**
   * Describe Recommendation Export Jobs
   *
   * @remarks
   * Describes recommendation export jobs created in the last seven days. Use the
   * ExportAutoScalingGroupRecommendations or ExportEC2InstanceRecommendations actions to request an
   * export of your recommendations. Then use the DescribeRecommendationExportJobs action to view
   * your export jobs.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.DescribeRecommendationExportJobsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRecommendationExportJobs(
    request: AwsComputeOptimizer.DescribeRecommendationExportJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.DescribeRecommendationExportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#DescribeRecommendationExportJobs",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRecommendationExportJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.DescribeRecommendationExportJobsError,
      },
      options,
    );
  }

  /**
   * Export Auto Scaling Group Recommendations
   *
   * @remarks
   * Exports optimization recommendations for Auto Scaling groups. Recommendations are exported in a
   * comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON)
   * (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify.
   * For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You
   * can have only one Auto Scaling group export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportAutoScalingGroupRecommendations(
    request: AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportAutoScalingGroupRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportAutoScalingGroupRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export EBSVolume Recommendations
   *
   * @remarks
   * Exports optimization recommendations for Amazon EBS volumes. Recommendations are exported in a
   * comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON)
   * (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify.
   * For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You
   * can have only one Amazon EBS volume export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.ExportEbsVolumeRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportEbsVolumeRecommendations(
    request: AwsComputeOptimizer.ExportEbsVolumeRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.ExportEbsVolumeRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportEBSVolumeRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportEbsVolumeRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.ExportEbsVolumeRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export EC2Instance Recommendations
   *
   * @remarks
   * Exports optimization recommendations for Amazon EC2 instances. Recommendations are exported in
   * a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON)
   * (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify.
   * For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You
   * can have only one Amazon EC2 instance export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.ExportEc2InstanceRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportEc2InstanceRecommendations(
    request: AwsComputeOptimizer.ExportEc2InstanceRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.ExportEc2InstanceRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportEC2InstanceRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportEc2InstanceRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.ExportEc2InstanceRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export ECSService Recommendations
   *
   * @remarks
   * Exports optimization recommendations for Amazon ECS services on Fargate. Recommendations are
   * exported in a CSV file, and its metadata in a JSON file, to an existing Amazon Simple Storage
   * Service (Amazon S3) bucket that you specify. For more information, see Exporting
   * Recommendations in the Compute Optimizer User Guide. You can only have one Amazon ECS service
   * export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.ExportEcsServiceRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportEcsServiceRecommendations(
    request: AwsComputeOptimizer.ExportEcsServiceRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.ExportEcsServiceRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportECSServiceRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportEcsServiceRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.ExportEcsServiceRecommendationsError,
      },
      options,
    );
  }

  /**
   * Export Lambda Function Recommendations
   *
   * @remarks
   * Exports optimization recommendations for Lambda functions. Recommendations are exported in a
   * comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON)
   * (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify.
   * For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You
   * can have only one Lambda function export job in progress per Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportLambdaFunctionRecommendations(
    request: AwsComputeOptimizer.ExportLambdaFunctionRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#ExportLambdaFunctionRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportLambdaFunctionRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get Auto Scaling Group Recommendations
   *
   * @remarks
   * Returns Auto Scaling group recommendations. Compute Optimizer generates recommendations for
   * Amazon EC2 Auto Scaling groups that meet a specific set of requirements. For more information,
   * see the Supported resources and requirements in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAutoScalingGroupRecommendations(
    request: AwsComputeOptimizer.GetAutoScalingGroupRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetAutoScalingGroupRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAutoScalingGroupRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get EBSVolume Recommendations
   *
   * @remarks
   * Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations. Compute Optimizer
   * generates recommendations for Amazon EBS volumes that meet a specific set of requirements. For
   * more information, see the Supported resources and requirements in the Compute Optimizer User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEbsVolumeRecommendationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEbsVolumeRecommendations(
    request: AwsComputeOptimizer.GetEbsVolumeRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEbsVolumeRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetEBSVolumeRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEbsVolumeRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEbsVolumeRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get EC2Instance Recommendations
   *
   * @remarks
   * Returns Amazon EC2 instance recommendations. Compute Optimizer generates recommendations for
   * Amazon Elastic Compute Cloud (Amazon EC2) instances that meet a specific set of requirements.
   * For more information, see the Supported resources and requirements in the Compute Optimizer
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEc2InstanceRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEc2InstanceRecommendations(
    request: AwsComputeOptimizer.GetEc2InstanceRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEc2InstanceRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetEC2InstanceRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEc2InstanceRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEc2InstanceRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get EC2Recommendation Projected Metrics
   *
   * @remarks
   * Returns the projected utilization metrics of Amazon EC2 instance recommendations. The Cpu and
   * Memory metrics are the only projected utilization metrics returned when you run this action.
   * Additionally, the Memory metric is returned only for resources that have the unified CloudWatch
   * agent installed on them. For more information, see Enabling Memory Utilization with the
   * CloudWatch Agent.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEc2RecommendationProjectedMetrics(
    request: AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetEC2RecommendationProjectedMetrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEc2RecommendationProjectedMetricsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError,
      },
      options,
    );
  }

  /**
   * Get ECSService Recommendation Projected Metrics
   *
   * @remarks
   * Returns the projected metrics of Amazon ECS service recommendations.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEcsServiceRecommendationProjectedMetrics(
    request: AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetECSServiceRecommendationProjectedMetrics",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEcsServiceRecommendationProjectedMetricsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError,
      },
      options,
    );
  }

  /**
   * Get ECSService Recommendations
   *
   * @remarks
   * Returns Amazon ECS service recommendations. Compute Optimizer generates recommendations for
   * Amazon ECS services on Fargate that meet a specific set of requirements. For more information,
   * see the Supported resources and requirements in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEcsServiceRecommendationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEcsServiceRecommendations(
    request: AwsComputeOptimizer.GetEcsServiceRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEcsServiceRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetECSServiceRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEcsServiceRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEcsServiceRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get Effective Recommendation Preferences
   *
   * @remarks
   * Returns the recommendation preferences that are in effect for a given resource, such as
   * enhanced infrastructure metrics. Considers all applicable preferences that you might have set
   * at the resource, account, and organization level. When you create a recommendation preference,
   * you can set its status to Active or Inactive. Use this action to view the recommendation
   * preferences that are in effect, or Active.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEffectiveRecommendationPreferences(
    request: AwsComputeOptimizer.GetEffectiveRecommendationPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetEffectiveRecommendationPreferences",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEffectiveRecommendationPreferencesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError,
      },
      options,
    );
  }

  /**
   * Get Enrollment Status
   *
   * @remarks
   * Returns the enrollment (opt in) status of an account to the Compute Optimizer service. If the
   * account is the management account of an organization, this action also confirms the enrollment
   * status of member accounts of the organization. Use the GetEnrollmentStatusesForOrganization
   * action to get detailed information about the enrollment status of member accounts of an
   * organization.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEnrollmentStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEnrollmentStatus(
    request: AwsComputeOptimizer.GetEnrollmentStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEnrollmentStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi("/#GetEnrollmentStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEnrollmentStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEnrollmentStatusError,
      },
      options,
    );
  }

  /**
   * Get Enrollment Statuses For Organization
   *
   * @remarks
   * Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if
   * your account is an organization management account. To get the enrollment status of standalone
   * accounts, use the GetEnrollmentStatus action.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEnrollmentStatusesForOrganization(
    request: AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetEnrollmentStatusesForOrganization",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEnrollmentStatusesForOrganizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError,
      },
      options,
    );
  }

  /**
   * Get Lambda Function Recommendations
   *
   * @remarks
   * Returns Lambda function recommendations. Compute Optimizer generates recommendations for
   * functions that meet a specific set of requirements. For more information, see the Supported
   * resources and requirements in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetLambdaFunctionRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLambdaFunctionRecommendations(
    request: AwsComputeOptimizer.GetLambdaFunctionRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetLambdaFunctionRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetLambdaFunctionRecommendations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLambdaFunctionRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetLambdaFunctionRecommendationsError,
      },
      options,
    );
  }

  /**
   * Get Recommendation Preferences
   *
   * @remarks
   * Returns existing recommendation preferences, such as enhanced infrastructure metrics. Use the
   * scope parameter to specify which preferences to return. You can specify to return preferences
   * for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group
   * Amazon Resource Name (ARN). For more information, see Activating enhanced infrastructure
   * metrics in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetRecommendationPreferencesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRecommendationPreferences(
    request: AwsComputeOptimizer.GetRecommendationPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetRecommendationPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetRecommendationPreferences",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRecommendationPreferencesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetRecommendationPreferencesError,
      },
      options,
    );
  }

  /**
   * Get Recommendation Summaries
   *
   * @remarks
   * Returns the optimization findings for an account. It returns the number of: Amazon EC2
   * instances in an account that are Underprovisioned, Overprovisioned, or Optimized. EC2Auto
   * Scaling groups in an account that are NotOptimized, or Optimized. Amazon EBS volumes in an
   * account that are NotOptimized, or Optimized. Lambda functions in an account that are
   * NotOptimized, or Optimized. Amazon ECS services in an account that are Underprovisioned,
   * Overprovisioned, or Optimized. Commercial software licenses in an account that are
   * InsufficientMetrics, NotOptimized or Optimized. Amazon Aurora and Amazon RDS databases in an
   * account that are Underprovisioned, Overprovisioned, Optimized, or NotOptimized.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.GetRecommendationSummariesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRecommendationSummaries(
    request: AwsComputeOptimizer.GetRecommendationSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.GetRecommendationSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#GetRecommendationSummaries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRecommendationSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.GetRecommendationSummariesError,
      },
      options,
    );
  }

  /**
   * Put Recommendation Preferences
   *
   * @remarks
   * Creates a new recommendation preference or updates an existing recommendation preference, such
   * as enhanced infrastructure metrics. For more information, see Activating enhanced
   * infrastructure metrics in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.PutRecommendationPreferencesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRecommendationPreferences(
    request: AwsComputeOptimizer.PutRecommendationPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.PutRecommendationPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi(
          "/#PutRecommendationPreferences",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRecommendationPreferencesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.PutRecommendationPreferencesError,
      },
      options,
    );
  }

  /**
   * Update Enrollment Status
   *
   * @remarks
   * Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer
   * service. If the account is a management account of an organization, this action can also be
   * used to enroll member accounts of the organization. You must have the appropriate permissions
   * to opt in to Compute Optimizer, to view its recommendations, and to opt out. For more
   * information, see Controlling access with Amazon Web Services Identity and Access Management in
   * the Compute Optimizer User Guide. When you opt in, Compute Optimizer automatically creates a
   * service-linked role in your account to access its data. For more information, see Using
   * Service-Linked Roles for Compute Optimizer in the Compute Optimizer User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsComputeOptimizer.UpdateEnrollmentStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEnrollmentStatus(
    request: AwsComputeOptimizer.UpdateEnrollmentStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsComputeOptimizer.UpdateEnrollmentStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsComputeOptimizerAwsComputeOptimizerApi("/#UpdateEnrollmentStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEnrollmentStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsComputeOptimizer.UpdateEnrollmentStatusError,
      },
      options,
    );
  }
}

export namespace AwsComputeOptimizer {
  export type DeleteRecommendationPreferencesRequestParams = {
    xAmzTarget: XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi;
  };

  export class DeleteRecommendationPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecommendationPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRecommendationExportJobsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRecommendationExportJobs;
  };

  export class DescribeRecommendationExportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRecommendationExportJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportAutoScalingGroupRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportAutoScalingGroupRecommendations;
  };

  export class ExportAutoScalingGroupRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportAutoScalingGroupRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportEbsVolumeRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportEbsVolumeRecommendations;
  };

  export class ExportEbsVolumeRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportEbsVolumeRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportEc2InstanceRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportEc2InstanceRecommendations;
  };

  export class ExportEc2InstanceRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportEc2InstanceRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportEcsServiceRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportEcsServiceRecommendations;
  };

  export class ExportEcsServiceRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportEcsServiceRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ExportLambdaFunctionRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetExportLambdaFunctionRecommendations;
  };

  export class ExportLambdaFunctionRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportLambdaFunctionRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetAutoScalingGroupRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetAutoScalingGroupRecommendations;
  };

  export class GetAutoScalingGroupRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutoScalingGroupRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEbsVolumeRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetEbsVolumeRecommendations;
  };

  export class GetEbsVolumeRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEbsVolumeRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEc2InstanceRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetEc2InstanceRecommendations;
  };

  export class GetEc2InstanceRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEc2InstanceRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEc2RecommendationProjectedMetricsRequestParams = {
    xAmzTarget: XAmzTargetGetEc2RecommendationProjectedMetrics;
  };

  export class GetEc2RecommendationProjectedMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEc2RecommendationProjectedMetricsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEcsServiceRecommendationProjectedMetricsRequestParams = {
    xAmzTarget: XAmzTargetGetEcsServiceRecommendationProjectedMetrics;
  };

  export class GetEcsServiceRecommendationProjectedMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEcsServiceRecommendationProjectedMetricsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEcsServiceRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetEcsServiceRecommendations;
  };

  export class GetEcsServiceRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEcsServiceRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEffectiveRecommendationPreferencesRequestParams = {
    xAmzTarget: XAmzTargetGetEffectiveRecommendationPreferences;
  };

  export class GetEffectiveRecommendationPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEffectiveRecommendationPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEnrollmentStatusRequest = {
    xAmzTarget: XAmzTargetGetEnrollmentStatus;
  };

  export class GetEnrollmentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnrollmentStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetEnrollmentStatusesForOrganizationRequestParams = {
    xAmzTarget: XAmzTargetGetEnrollmentStatusesForOrganization;
  };

  export class GetEnrollmentStatusesForOrganizationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnrollmentStatusesForOrganizationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetLambdaFunctionRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetGetLambdaFunctionRecommendations;
  };

  export class GetLambdaFunctionRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLambdaFunctionRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetRecommendationPreferencesRequestParams = {
    xAmzTarget: XAmzTargetGetRecommendationPreferences;
  };

  export class GetRecommendationPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommendationPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetRecommendationSummariesRequestParams = {
    xAmzTarget: XAmzTargetGetRecommendationSummaries;
  };

  export class GetRecommendationSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommendationSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type PutRecommendationPreferencesRequestParams = {
    xAmzTarget: XAmzTargetPutRecommendationPreferences;
  };

  export class PutRecommendationPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutRecommendationPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEnrollmentStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus;
  };

  export class UpdateEnrollmentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnrollmentStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
