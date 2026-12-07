<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutomationEventApi — operations

Accessor: `client.automationEventApi` · Source: `src/resources/automation-event-api.ts` · 3 operations · Request and error types: namespace `AutomationEventApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-compute-optimizer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAutomationEvent

- **Signature**: `getAutomationEvent(request: AutomationEventApi.GetAutomationEventRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationEventApi.GetAutomationEventError>`
- **Wire**: `POST /#GetAutomationEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationEventApi.GetAutomationEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationEventApi.GetAutomationEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsComputeOptimizerAutomationEventApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsComputeOptimizerAutomationEventApi` | `xAmzTargetAwsComputeOptimizerAutomationEventApiSchema` | `src/models/xamz-target-aws-compute-optimizer-automation-event-api.ts` |

### listAutomationEvents

- **Signature**: `listAutomationEvents(request: AutomationEventApi.ListAutomationEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationEventApi.ListAutomationEventsError>`
- **Wire**: `POST /#ListAutomationEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationEventApi.ListAutomationEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationEventApi.ListAutomationEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationEvents` | `xAmzTargetListAutomationEventsSchema` | `src/models/xamz-target-list-automation-events.ts` |

### startAutomationEvent

- **Signature**: `startAutomationEvent(request: AutomationEventApi.StartAutomationEventRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationEventApi.StartAutomationEventError>`
- **Wire**: `POST /#StartAutomationEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationEventApi.StartAutomationEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationEventApi.StartAutomationEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartAutomationEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartAutomationEvent` | `xAmzTargetStartAutomationEventSchema` | `src/models/xamz-target-start-automation-event.ts` |

