<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsComputeOptimizer — operations

Accessor: `client.awsComputeOptimizer` · Source: `src/resources/aws-compute-optimizer.ts` · 21 operations · Request and error types: namespace `AwsComputeOptimizer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-compute-optimizer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteRecommendationPreferences

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteRecommendationPreferences(request: AwsComputeOptimizer.DeleteRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.DeleteRecommendationPreferencesError>`
- **Wire**: `POST /#DeleteRecommendationPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.DeleteRecommendationPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.DeleteRecommendationPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi` | `xAmzTargetAwsComputeOptimizerAwsComputeOptimizerApiSchema` | `src/models/xamz-target-aws-compute-optimizer-aws-compute-optimizer-api.ts` |

### describeRecommendationExportJobs

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRecommendationExportJobs(request: AwsComputeOptimizer.DescribeRecommendationExportJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.DescribeRecommendationExportJobsError>`
- **Wire**: `POST /#DescribeRecommendationExportJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.DescribeRecommendationExportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.DescribeRecommendationExportJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRecommendationExportJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRecommendationExportJobs` | `xAmzTargetDescribeRecommendationExportJobsSchema` | `src/models/xamz-target-describe-recommendation-export-jobs.ts` |

### exportAutoScalingGroupRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportAutoScalingGroupRecommendations(request: AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError>`
- **Wire**: `POST /#ExportAutoScalingGroupRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportAutoScalingGroupRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportAutoScalingGroupRecommendations` | `xAmzTargetExportAutoScalingGroupRecommendationsSchema` | `src/models/xamz-target-export-auto-scaling-group-recommendations.ts` |

### exportEbsVolumeRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportEbsVolumeRecommendations(request: AwsComputeOptimizer.ExportEbsVolumeRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.ExportEbsVolumeRecommendationsError>`
- **Wire**: `POST /#ExportEBSVolumeRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.ExportEbsVolumeRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.ExportEbsVolumeRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportEbsVolumeRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportEbsVolumeRecommendations` | `xAmzTargetExportEbsVolumeRecommendationsSchema` | `src/models/xamz-target-export-ebs-volume-recommendations.ts` |

### exportEc2InstanceRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportEc2InstanceRecommendations(request: AwsComputeOptimizer.ExportEc2InstanceRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.ExportEc2InstanceRecommendationsError>`
- **Wire**: `POST /#ExportEC2InstanceRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.ExportEc2InstanceRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.ExportEc2InstanceRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportEc2InstanceRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportEc2InstanceRecommendations` | `xAmzTargetExportEc2InstanceRecommendationsSchema` | `src/models/xamz-target-export-ec2-instance-recommendations.ts` |

### exportEcsServiceRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportEcsServiceRecommendations(request: AwsComputeOptimizer.ExportEcsServiceRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.ExportEcsServiceRecommendationsError>`
- **Wire**: `POST /#ExportECSServiceRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.ExportEcsServiceRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.ExportEcsServiceRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportEcsServiceRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportEcsServiceRecommendations` | `xAmzTargetExportEcsServiceRecommendationsSchema` | `src/models/xamz-target-export-ecs-service-recommendations.ts` |

### exportLambdaFunctionRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportLambdaFunctionRecommendations(request: AwsComputeOptimizer.ExportLambdaFunctionRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError>`
- **Wire**: `POST /#ExportLambdaFunctionRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.ExportLambdaFunctionRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportLambdaFunctionRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportLambdaFunctionRecommendations` | `xAmzTargetExportLambdaFunctionRecommendationsSchema` | `src/models/xamz-target-export-lambda-function-recommendations.ts` |

### getAutoScalingGroupRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutoScalingGroupRecommendations(request: AwsComputeOptimizer.GetAutoScalingGroupRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError>`
- **Wire**: `POST /#GetAutoScalingGroupRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetAutoScalingGroupRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAutoScalingGroupRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAutoScalingGroupRecommendations` | `xAmzTargetGetAutoScalingGroupRecommendationsSchema` | `src/models/xamz-target-get-auto-scaling-group-recommendations.ts` |

### getEbsVolumeRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEbsVolumeRecommendations(request: AwsComputeOptimizer.GetEbsVolumeRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEbsVolumeRecommendationsError>`
- **Wire**: `POST /#GetEBSVolumeRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEbsVolumeRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEbsVolumeRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEbsVolumeRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEbsVolumeRecommendations` | `xAmzTargetGetEbsVolumeRecommendationsSchema` | `src/models/xamz-target-get-ebs-volume-recommendations.ts` |

### getEc2InstanceRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEc2InstanceRecommendations(request: AwsComputeOptimizer.GetEc2InstanceRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEc2InstanceRecommendationsError>`
- **Wire**: `POST /#GetEC2InstanceRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEc2InstanceRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEc2InstanceRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEc2InstanceRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEc2InstanceRecommendations` | `xAmzTargetGetEc2InstanceRecommendationsSchema` | `src/models/xamz-target-get-ec2-instance-recommendations.ts` |

### getEc2RecommendationProjectedMetrics

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEc2RecommendationProjectedMetrics(request: AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError>`
- **Wire**: `POST /#GetEC2RecommendationProjectedMetrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEc2RecommendationProjectedMetrics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEc2RecommendationProjectedMetrics` | `xAmzTargetGetEc2RecommendationProjectedMetricsSchema` | `src/models/xamz-target-get-ec2-recommendation-projected-metrics.ts` |

### getEcsServiceRecommendationProjectedMetrics

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEcsServiceRecommendationProjectedMetrics(request: AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError>`
- **Wire**: `POST /#GetECSServiceRecommendationProjectedMetrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEcsServiceRecommendationProjectedMetrics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEcsServiceRecommendationProjectedMetrics` | `xAmzTargetGetEcsServiceRecommendationProjectedMetricsSchema` | `src/models/xamz-target-get-ecs-service-recommendation-projected-metrics.ts` |

### getEcsServiceRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEcsServiceRecommendations(request: AwsComputeOptimizer.GetEcsServiceRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEcsServiceRecommendationsError>`
- **Wire**: `POST /#GetECSServiceRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEcsServiceRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEcsServiceRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEcsServiceRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEcsServiceRecommendations` | `xAmzTargetGetEcsServiceRecommendationsSchema` | `src/models/xamz-target-get-ecs-service-recommendations.ts` |

### getEffectiveRecommendationPreferences

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEffectiveRecommendationPreferences(request: AwsComputeOptimizer.GetEffectiveRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError>`
- **Wire**: `POST /#GetEffectiveRecommendationPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEffectiveRecommendationPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEffectiveRecommendationPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEffectiveRecommendationPreferences` | `xAmzTargetGetEffectiveRecommendationPreferencesSchema` | `src/models/xamz-target-get-effective-recommendation-preferences.ts` |

### getEnrollmentStatus

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEnrollmentStatus(request: AwsComputeOptimizer.GetEnrollmentStatusRequest, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEnrollmentStatusError>`
- **Wire**: `POST /#GetEnrollmentStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEnrollmentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEnrollmentStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEnrollmentStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEnrollmentStatus` | `xAmzTargetGetEnrollmentStatusSchema` | `src/models/xamz-target-get-enrollment-status.ts` |

### getEnrollmentStatusesForOrganization

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEnrollmentStatusesForOrganization(request: AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError>`
- **Wire**: `POST /#GetEnrollmentStatusesForOrganization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEnrollmentStatusesForOrganization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEnrollmentStatusesForOrganization` | `xAmzTargetGetEnrollmentStatusesForOrganizationSchema` | `src/models/xamz-target-get-enrollment-statuses-for-organization.ts` |

### getLambdaFunctionRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLambdaFunctionRecommendations(request: AwsComputeOptimizer.GetLambdaFunctionRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetLambdaFunctionRecommendationsError>`
- **Wire**: `POST /#GetLambdaFunctionRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetLambdaFunctionRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetLambdaFunctionRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLambdaFunctionRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLambdaFunctionRecommendations` | `xAmzTargetGetLambdaFunctionRecommendationsSchema` | `src/models/xamz-target-get-lambda-function-recommendations.ts` |

### getRecommendationPreferences

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecommendationPreferences(request: AwsComputeOptimizer.GetRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetRecommendationPreferencesError>`
- **Wire**: `POST /#GetRecommendationPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetRecommendationPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetRecommendationPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRecommendationPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRecommendationPreferences` | `xAmzTargetGetRecommendationPreferencesSchema` | `src/models/xamz-target-get-recommendation-preferences.ts` |

### getRecommendationSummaries

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecommendationSummaries(request: AwsComputeOptimizer.GetRecommendationSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.GetRecommendationSummariesError>`
- **Wire**: `POST /#GetRecommendationSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.GetRecommendationSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.GetRecommendationSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRecommendationSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRecommendationSummaries` | `xAmzTargetGetRecommendationSummariesSchema` | `src/models/xamz-target-get-recommendation-summaries.ts` |

### putRecommendationPreferences

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putRecommendationPreferences(request: AwsComputeOptimizer.PutRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.PutRecommendationPreferencesError>`
- **Wire**: `POST /#PutRecommendationPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.PutRecommendationPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.PutRecommendationPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRecommendationPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRecommendationPreferences` | `xAmzTargetPutRecommendationPreferencesSchema` | `src/models/xamz-target-put-recommendation-preferences.ts` |

### updateEnrollmentStatus

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEnrollmentStatus(request: AwsComputeOptimizer.UpdateEnrollmentStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsComputeOptimizer.UpdateEnrollmentStatusError>`
- **Wire**: `POST /#UpdateEnrollmentStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AwsComputeOptimizer.UpdateEnrollmentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsComputeOptimizer.UpdateEnrollmentStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEnrollmentStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEnrollmentStatus` | `xAmzTargetUpdateEnrollmentStatusSchema` | `src/models/xamz-target-update-enrollment-status.ts` |

