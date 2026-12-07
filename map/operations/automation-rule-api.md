<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutomationRuleApi — operations

Accessor: `client.automationRuleApi` · Source: `src/resources/automation-rule-api.ts` · 5 operations · Request and error types: namespace `AutomationRuleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-compute-optimizer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAutomationRule

- **Signature**: `createAutomationRule(request: AutomationRuleApi.CreateAutomationRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationRuleApi.CreateAutomationRuleError>`
- **Wire**: `POST /#CreateAutomationRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationRuleApi.CreateAutomationRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationRuleApi.CreateAutomationRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsComputeOptimizerAutomationRuleApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsComputeOptimizerAutomationRuleApi` | `xAmzTargetAwsComputeOptimizerAutomationRuleApiSchema` | `src/models/xamz-target-aws-compute-optimizer-automation-rule-api.ts` |

### deleteAutomationRule

- **Signature**: `deleteAutomationRule(request: AutomationRuleApi.DeleteAutomationRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationRuleApi.DeleteAutomationRuleError>`
- **Wire**: `POST /#DeleteAutomationRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationRuleApi.DeleteAutomationRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationRuleApi.DeleteAutomationRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAutomationRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAutomationRule` | `xAmzTargetDeleteAutomationRuleSchema` | `src/models/xamz-target-delete-automation-rule.ts` |

### getAutomationRule

- **Signature**: `getAutomationRule(request: AutomationRuleApi.GetAutomationRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationRuleApi.GetAutomationRuleError>`
- **Wire**: `POST /#GetAutomationRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationRuleApi.GetAutomationRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationRuleApi.GetAutomationRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAutomationRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAutomationRule` | `xAmzTargetGetAutomationRuleSchema` | `src/models/xamz-target-get-automation-rule.ts` |

### listAutomationRules

- **Signature**: `listAutomationRules(request: AutomationRuleApi.ListAutomationRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationRuleApi.ListAutomationRulesError>`
- **Wire**: `POST /#ListAutomationRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationRuleApi.ListAutomationRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationRuleApi.ListAutomationRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAutomationRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAutomationRules` | `xAmzTargetListAutomationRulesSchema` | `src/models/xamz-target-list-automation-rules.ts` |

### updateAutomationRule

- **Signature**: `updateAutomationRule(request: AutomationRuleApi.UpdateAutomationRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, AutomationRuleApi.UpdateAutomationRuleError>`
- **Wire**: `POST /#UpdateAutomationRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `AutomationRuleApi.UpdateAutomationRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutomationRuleApi.UpdateAutomationRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAutomationRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAutomationRule` | `xAmzTargetUpdateAutomationRuleSchema` | `src/models/xamz-target-update-automation-rule.ts` |

