<!-- Generated file — do not edit; regenerated with the SDK. -->

# Account — operations

Accessor: `client.account` · Source: `src/resources/account.ts` · 3 operations · Request and error types: namespace `Account`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-compute-optimizer`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAccounts

- **Signature**: `associateAccounts(request: Account.AssociateAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.AssociateAccountsError>`
- **Wire**: `POST /#AssociateAccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Account.AssociateAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.AssociateAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### disassociateAccounts

- **Signature**: `disassociateAccounts(request: Account.DisassociateAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.DisassociateAccountsError>`
- **Wire**: `POST /#DisassociateAccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Account.DisassociateAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.DisassociateAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateAccounts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateAccounts` | `xAmzTargetDisassociateAccountsSchema` | `src/models/xamz-target-disassociate-accounts.ts` |

### listAccounts

- **Signature**: `listAccounts(request: Account.ListAccountsRequestParams, options?: RequestOptions): ApiPromise<undefined, Account.ListAccountsError>`
- **Wire**: `POST /#ListAccounts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonComputeOptimizerError` with `kind: "api"`, an instance of `Account.ListAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.ListAccountsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccounts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccounts` | `xAmzTargetListAccountsSchema` | `src/models/xamz-target-list-accounts.ts` |

