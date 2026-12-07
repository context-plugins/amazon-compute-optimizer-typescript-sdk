<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 19 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-compute-optimizer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### exportIdleRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportIdleRecommendations(request: Operations.ExportIdleRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ExportIdleRecommendationsError>`
- **Wire**: `POST /#ExportIdleRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ExportIdleRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportIdleRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportIdleRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportIdleRecommendations` | `xAmzTargetExportIdleRecommendationsSchema` | `src/models/xamz-target-export-idle-recommendations.ts` |

### exportLicenseRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportLicenseRecommendations(request: Operations.ExportLicenseRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ExportLicenseRecommendationsError>`
- **Wire**: `POST /#ExportLicenseRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ExportLicenseRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportLicenseRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportLicenseRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportLicenseRecommendations` | `xAmzTargetExportLicenseRecommendationsSchema` | `src/models/xamz-target-export-license-recommendations.ts` |

### exportRdsDatabaseRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `exportRdsDatabaseRecommendations(request: Operations.ExportRdsDatabaseRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ExportRdsDatabaseRecommendationsError>`
- **Wire**: `POST /#ExportRDSDatabaseRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ExportRdsDatabaseRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExportRdsDatabaseRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportRdsDatabaseRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportRdsDatabaseRecommendations` | `xAmzTargetExportRdsDatabaseRecommendationsSchema` | `src/models/xamz-target-export-rds-database-recommendations.ts` |

### getEnrollmentConfiguration

- **Signature**: `getEnrollmentConfiguration(request: Operations.GetEnrollmentConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetEnrollmentConfigurationError>`
- **Wire**: `POST /#GetEnrollmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.GetEnrollmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEnrollmentConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEnrollmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEnrollmentConfiguration` | `xAmzTargetGetEnrollmentConfigurationSchema` | `src/models/xamz-target-get-enrollment-configuration.ts` |

### getIdleRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIdleRecommendations(request: Operations.GetIdleRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetIdleRecommendationsError>`
- **Wire**: `POST /#GetIdleRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.GetIdleRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetIdleRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetIdleRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetIdleRecommendations` | `xAmzTargetGetIdleRecommendationsSchema` | `src/models/xamz-target-get-idle-recommendations.ts` |

### getLicenseRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLicenseRecommendations(request: Operations.GetLicenseRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetLicenseRecommendationsError>`
- **Wire**: `POST /#GetLicenseRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.GetLicenseRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetLicenseRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetLicenseRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetLicenseRecommendations` | `xAmzTargetGetLicenseRecommendationsSchema` | `src/models/xamz-target-get-license-recommendations.ts` |

### getRdsDatabaseRecommendationProjectedMetrics

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRdsDatabaseRecommendationProjectedMetrics(request: Operations.GetRdsDatabaseRecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetRdsDatabaseRecommendationProjectedMetricsError>`
- **Wire**: `POST /#GetRDSDatabaseRecommendationProjectedMetrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.GetRdsDatabaseRecommendationProjectedMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRdsDatabaseRecommendationProjectedMetricsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics` | `xAmzTargetGetRdsDatabaseRecommendationProjectedMetricsSchema` | `src/models/xamz-target-get-rds-database-recommendation-projected-metrics.ts` |

### getRdsDatabaseRecommendations

- **Server**: `defaultAwsComputeOptimizerAwsComputeOptimizerApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRdsDatabaseRecommendations(request: Operations.GetRdsDatabaseRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetRdsDatabaseRecommendationsError>`
- **Wire**: `POST /#GetRDSDatabaseRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.GetRdsDatabaseRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRdsDatabaseRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRdsDatabaseRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRdsDatabaseRecommendations` | `xAmzTargetGetRdsDatabaseRecommendationsSchema` | `src/models/xamz-target-get-rds-database-recommendations.ts` |

### listAutomationEventSteps

- **Signature**: `listAutomationEventSteps(request: Operations.ListAutomationEventStepsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAutomationEventStepsError>`
- **Wire**: `POST /#ListAutomationEventSteps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListAutomationEventStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAutomationEventStepsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationEventSteps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationEventSteps` | `xAmzTargetListAutomationEventStepsSchema` | `src/models/xamz-target-list-automation-event-steps.ts` |

### listAutomationEventSummaries

- **Signature**: `listAutomationEventSummaries(request: Operations.ListAutomationEventSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAutomationEventSummariesError>`
- **Wire**: `POST /#ListAutomationEventSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListAutomationEventSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAutomationEventSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationEventSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationEventSummaries` | `xAmzTargetListAutomationEventSummariesSchema` | `src/models/xamz-target-list-automation-event-summaries.ts` |

### listAutomationRulePreview

- **Signature**: `listAutomationRulePreview(request: Operations.ListAutomationRulePreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAutomationRulePreviewError>`
- **Wire**: `POST /#ListAutomationRulePreview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListAutomationRulePreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAutomationRulePreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationRulePreview` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationRulePreview` | `xAmzTargetListAutomationRulePreviewSchema` | `src/models/xamz-target-list-automation-rule-preview.ts` |

### listAutomationRulePreviewSummaries

- **Signature**: `listAutomationRulePreviewSummaries(request: Operations.ListAutomationRulePreviewSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAutomationRulePreviewSummariesError>`
- **Wire**: `POST /#ListAutomationRulePreviewSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListAutomationRulePreviewSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAutomationRulePreviewSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationRulePreviewSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationRulePreviewSummaries` | `xAmzTargetListAutomationRulePreviewSummariesSchema` | `src/models/xamz-target-list-automation-rule-preview-summaries.ts` |

### listRecommendedActionSummaries

- **Signature**: `listRecommendedActionSummaries(request: Operations.ListRecommendedActionSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRecommendedActionSummariesError>`
- **Wire**: `POST /#ListRecommendedActionSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListRecommendedActionSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecommendedActionSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRecommendedActionSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRecommendedActionSummaries` | `xAmzTargetListRecommendedActionSummariesSchema` | `src/models/xamz-target-list-recommended-action-summaries.ts` |

### listRecommendedActions

- **Signature**: `listRecommendedActions(request: Operations.ListRecommendedActionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRecommendedActionsError>`
- **Wire**: `POST /#ListRecommendedActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListRecommendedActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecommendedActionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRecommendedActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRecommendedActions` | `xAmzTargetListRecommendedActionsSchema` | `src/models/xamz-target-list-recommended-actions.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### rollbackAutomationEvent

- **Signature**: `rollbackAutomationEvent(request: Operations.RollbackAutomationEventRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RollbackAutomationEventError>`
- **Wire**: `POST /#RollbackAutomationEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.RollbackAutomationEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RollbackAutomationEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsComputeOptimizerOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsComputeOptimizerOperationsApi` | `xAmzTargetAwsComputeOptimizerOperationsApiSchema` | `src/models/xamz-target-aws-compute-optimizer-operations-api.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateEnrollmentConfiguration

- **Signature**: `updateEnrollmentConfiguration(request: Operations.UpdateEnrollmentConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateEnrollmentConfigurationError>`
- **Wire**: `POST /#UpdateEnrollmentConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Operations.UpdateEnrollmentConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateEnrollmentConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEnrollmentConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEnrollmentConfiguration` | `xAmzTargetUpdateEnrollmentConfigurationSchema` | `src/models/xamz-target-update-enrollment-configuration.ts` |

