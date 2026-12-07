# Reference

> Source: [AmazonComputeOptimizerClient](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>associateAccounts(request: Account.AssociateAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.AssociateAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates one or more member accounts with your organization's management account, enabling centralized implementation of optimization actions across those accounts. Once associated, the management account (or a delegated administrator) can apply recommended actions to the member account. When you associate a member account, its organization rule mode is automatically set to "Any allowed," which permits the management account to create Automation rules that automatically apply actions to that account. If the member account has not previously enabled the Automation feature, the association process automatically enables it. Only the management account or a delegated administrator can perform this action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.associateAccounts({
    xAmzTarget: XAmzTarget.ComputeOptimizerAutomationServiceAssociateAccounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.AssociateAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .associateAccounts({ xAmzTarget: XAmzTarget.ComputeOptimizerAutomationServiceAssociateAccounts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.associateAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.AssociateAccountsError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.associateAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.AssociateAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAccounts(request: Account.DisassociateAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.DisassociateAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates member accounts from your organization's management account, removing centralized automation capabilities. Once disassociated, organization rules no longer apply to the member account, and the management account (or delegated administrator) cannot create Automation rules for that account. Only the management account or a delegated administrator can perform this action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.disassociateAccounts({
    xAmzTarget: XAmzTargetDisassociateAccounts.ComputeOptimizerAutomationServiceDisassociateAccounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.DisassociateAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .disassociateAccounts({
    xAmzTarget: XAmzTargetDisassociateAccounts.ComputeOptimizerAutomationServiceDisassociateAccounts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateAccounts](src/models/xamz-target-disassociate-accounts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.disassociateAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.DisassociateAccountsError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.disassociateAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.DisassociateAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccounts(request: Account.ListAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Account.ListAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the accounts in your organization that are enrolled in Compute Optimizer and whether they have enabled Automation. Only the management account or a delegated administrator can perform this action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.account.listAccounts({
    xAmzTarget: XAmzTargetListAccounts.ComputeOptimizerAutomationServiceListAccounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Account.ListAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .listAccounts({ xAmzTarget: XAmzTargetListAccounts.ComputeOptimizerAutomationServiceListAccounts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccounts](src/models/xamz-target-list-accounts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.listAccounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Account.ListAccountsError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.listAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Account.ListAccountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AutomationEventApi

> Source: [AutomationEventApi](src/resources/automation-event-api.ts)

<details>
<summary><code>getAutomationEvent(request: AutomationEventApi.GetAutomationEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationEventApi.GetAutomationEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a specific automation event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationEventApi.getAutomationEvent({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAutomationEventApi.ComputeOptimizerAutomationServiceGetAutomationEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationEventApi.GetAutomationEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationEventApi
  .getAutomationEvent({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAutomationEventApi.ComputeOptimizerAutomationServiceGetAutomationEvent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsComputeOptimizerAutomationEventApi](src/models/xamz-target-aws-compute-optimizer-automation-event-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationEventApi.getAutomationEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationEventApi.GetAutomationEventError](src/resources/automation-event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationEventApi.getAutomationEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationEventApi.GetAutomationEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationEvents(request: AutomationEventApi.ListAutomationEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationEventApi.ListAutomationEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists automation events based on specified filters. You can retrieve events that were created within the past year.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationEventApi.listAutomationEvents({
    xAmzTarget: XAmzTargetListAutomationEvents.ComputeOptimizerAutomationServiceListAutomationEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationEventApi.ListAutomationEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationEventApi
  .listAutomationEvents({
    xAmzTarget: XAmzTargetListAutomationEvents.ComputeOptimizerAutomationServiceListAutomationEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationEvents](src/models/xamz-target-list-automation-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationEventApi.listAutomationEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationEventApi.ListAutomationEventsError](src/resources/automation-event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationEventApi.listAutomationEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationEventApi.ListAutomationEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAutomationEvent(request: AutomationEventApi.StartAutomationEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationEventApi.StartAutomationEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a one-time, on-demand automation for the specified recommended action. Management accounts and delegated administrators can only initiate recommended actions for associated member accounts. You can associate a member account using AssociateAccounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationEventApi.startAutomationEvent({
    xAmzTarget: XAmzTargetStartAutomationEvent.ComputeOptimizerAutomationServiceStartAutomationEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationEventApi.StartAutomationEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationEventApi
  .startAutomationEvent({
    xAmzTarget: XAmzTargetStartAutomationEvent.ComputeOptimizerAutomationServiceStartAutomationEvent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartAutomationEvent](src/models/xamz-target-start-automation-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationEventApi.startAutomationEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationEventApi.StartAutomationEventError](src/resources/automation-event-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationEventApi.startAutomationEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationEventApi.StartAutomationEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AutomationRuleApi

> Source: [AutomationRuleApi](src/resources/automation-rule-api.ts)

<details>
<summary><code>createAutomationRule(request: AutomationRuleApi.CreateAutomationRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationRuleApi.CreateAutomationRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new automation rule to apply recommended actions to resources based on specified criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationRuleApi.createAutomationRule({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAutomationRuleApi.ComputeOptimizerAutomationServiceCreateAutomationRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationRuleApi.CreateAutomationRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationRuleApi
  .createAutomationRule({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAutomationRuleApi.ComputeOptimizerAutomationServiceCreateAutomationRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsComputeOptimizerAutomationRuleApi](src/models/xamz-target-aws-compute-optimizer-automation-rule-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationRuleApi.createAutomationRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationRuleApi.CreateAutomationRuleError](src/resources/automation-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationRuleApi.createAutomationRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationRuleApi.CreateAutomationRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAutomationRule(request: AutomationRuleApi.DeleteAutomationRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationRuleApi.DeleteAutomationRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing automation rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationRuleApi.deleteAutomationRule({
    xAmzTarget: XAmzTargetDeleteAutomationRule.ComputeOptimizerAutomationServiceDeleteAutomationRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationRuleApi.DeleteAutomationRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationRuleApi
  .deleteAutomationRule({
    xAmzTarget: XAmzTargetDeleteAutomationRule.ComputeOptimizerAutomationServiceDeleteAutomationRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAutomationRule](src/models/xamz-target-delete-automation-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationRuleApi.deleteAutomationRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationRuleApi.DeleteAutomationRuleError](src/resources/automation-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationRuleApi.deleteAutomationRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationRuleApi.DeleteAutomationRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAutomationRule(request: AutomationRuleApi.GetAutomationRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationRuleApi.GetAutomationRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a specific automation rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationRuleApi.getAutomationRule({
    xAmzTarget: XAmzTargetGetAutomationRule.ComputeOptimizerAutomationServiceGetAutomationRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationRuleApi.GetAutomationRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationRuleApi
  .getAutomationRule({
    xAmzTarget: XAmzTargetGetAutomationRule.ComputeOptimizerAutomationServiceGetAutomationRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAutomationRule](src/models/xamz-target-get-automation-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationRuleApi.getAutomationRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationRuleApi.GetAutomationRuleError](src/resources/automation-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationRuleApi.getAutomationRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationRuleApi.GetAutomationRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationRules(request: AutomationRuleApi.ListAutomationRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationRuleApi.ListAutomationRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the automation rules that match specified filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationRuleApi.listAutomationRules({
    xAmzTarget: XAmzTargetListAutomationRules.ComputeOptimizerAutomationServiceListAutomationRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationRuleApi.ListAutomationRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationRuleApi
  .listAutomationRules({
    xAmzTarget: XAmzTargetListAutomationRules.ComputeOptimizerAutomationServiceListAutomationRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationRules](src/models/xamz-target-list-automation-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationRuleApi.listAutomationRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationRuleApi.ListAutomationRulesError](src/resources/automation-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationRuleApi.listAutomationRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationRuleApi.ListAutomationRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAutomationRule(request: AutomationRuleApi.UpdateAutomationRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AutomationRuleApi.UpdateAutomationRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing automation rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.automationRuleApi.updateAutomationRule({
    xAmzTarget: XAmzTargetUpdateAutomationRule.ComputeOptimizerAutomationServiceUpdateAutomationRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AutomationRuleApi.UpdateAutomationRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.automationRuleApi
  .updateAutomationRule({
    xAmzTarget: XAmzTargetUpdateAutomationRule.ComputeOptimizerAutomationServiceUpdateAutomationRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAutomationRule](src/models/xamz-target-update-automation-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.automationRuleApi.updateAutomationRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutomationRuleApi.UpdateAutomationRuleError](src/resources/automation-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.automationRuleApi.updateAutomationRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutomationRuleApi.UpdateAutomationRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AwsComputeOptimizer

> Source: [AwsComputeOptimizer](src/resources/aws-compute-optimizer.ts)

<details>
<summary><code>deleteRecommendationPreferences(request: AwsComputeOptimizer.DeleteRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.DeleteRecommendationPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a recommendation preference, such as enhanced infrastructure metrics. For more information, see Activating enhanced infrastructure metrics in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.deleteRecommendationPreferences({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi.ComputeOptimizerServiceDeleteRecommendationPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.DeleteRecommendationPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .deleteRecommendationPreferences({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi.ComputeOptimizerServiceDeleteRecommendationPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsComputeOptimizerAwsComputeOptimizerApi](src/models/xamz-target-aws-compute-optimizer-aws-compute-optimizer-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.deleteRecommendationPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.DeleteRecommendationPreferencesError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.deleteRecommendationPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.DeleteRecommendationPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRecommendationExportJobs(request: AwsComputeOptimizer.DescribeRecommendationExportJobsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.DescribeRecommendationExportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes recommendation export jobs created in the last seven days. Use the ExportAutoScalingGroupRecommendations or ExportEC2InstanceRecommendations actions to request an export of your recommendations. Then use the DescribeRecommendationExportJobs action to view your export jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.describeRecommendationExportJobs({
    xAmzTarget:
      XAmzTargetDescribeRecommendationExportJobs.ComputeOptimizerServiceDescribeRecommendationExportJobs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.DescribeRecommendationExportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .describeRecommendationExportJobs({
    xAmzTarget:
      XAmzTargetDescribeRecommendationExportJobs.ComputeOptimizerServiceDescribeRecommendationExportJobs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRecommendationExportJobs](src/models/xamz-target-describe-recommendation-export-jobs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.describeRecommendationExportJobs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.DescribeRecommendationExportJobsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.describeRecommendationExportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.DescribeRecommendationExportJobsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportAutoScalingGroupRecommendations(request: AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports optimization recommendations for Auto Scaling groups. Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one Auto Scaling group export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.exportAutoScalingGroupRecommendations({
    xAmzTarget:
      XAmzTargetExportAutoScalingGroupRecommendations.ComputeOptimizerServiceExportAutoScalingGroupRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .exportAutoScalingGroupRecommendations({
    xAmzTarget:
      XAmzTargetExportAutoScalingGroupRecommendations.ComputeOptimizerServiceExportAutoScalingGroupRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportAutoScalingGroupRecommendations](src/models/xamz-target-export-auto-scaling-group-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.exportAutoScalingGroupRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.exportAutoScalingGroupRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.ExportAutoScalingGroupRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportEbsVolumeRecommendations(request: AwsComputeOptimizer.ExportEbsVolumeRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.ExportEbsVolumeRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports optimization recommendations for Amazon EBS volumes. Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one Amazon EBS volume export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.exportEbsVolumeRecommendations({
    xAmzTarget:
      XAmzTargetExportEbsVolumeRecommendations.ComputeOptimizerServiceExportEbsVolumeRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.ExportEbsVolumeRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .exportEbsVolumeRecommendations({
    xAmzTarget:
      XAmzTargetExportEbsVolumeRecommendations.ComputeOptimizerServiceExportEbsVolumeRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportEbsVolumeRecommendations](src/models/xamz-target-export-ebs-volume-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.exportEbsVolumeRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.ExportEbsVolumeRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.exportEbsVolumeRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.ExportEbsVolumeRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportEc2InstanceRecommendations(request: AwsComputeOptimizer.ExportEc2InstanceRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.ExportEc2InstanceRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports optimization recommendations for Amazon EC2 instances. Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one Amazon EC2 instance export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.exportEc2InstanceRecommendations({
    xAmzTarget:
      XAmzTargetExportEc2InstanceRecommendations.ComputeOptimizerServiceExportEc2InstanceRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.ExportEc2InstanceRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .exportEc2InstanceRecommendations({
    xAmzTarget:
      XAmzTargetExportEc2InstanceRecommendations.ComputeOptimizerServiceExportEc2InstanceRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportEc2InstanceRecommendations](src/models/xamz-target-export-ec2-instance-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.exportEc2InstanceRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.ExportEc2InstanceRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.exportEc2InstanceRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.ExportEc2InstanceRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportEcsServiceRecommendations(request: AwsComputeOptimizer.ExportEcsServiceRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.ExportEcsServiceRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports optimization recommendations for Amazon ECS services on Fargate. Recommendations are exported in a CSV file, and its metadata in a JSON file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can only have one Amazon ECS service export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.exportEcsServiceRecommendations({
    xAmzTarget:
      XAmzTargetExportEcsServiceRecommendations.ComputeOptimizerServiceExportEcsServiceRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.ExportEcsServiceRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .exportEcsServiceRecommendations({
    xAmzTarget:
      XAmzTargetExportEcsServiceRecommendations.ComputeOptimizerServiceExportEcsServiceRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportEcsServiceRecommendations](src/models/xamz-target-export-ecs-service-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.exportEcsServiceRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.ExportEcsServiceRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.exportEcsServiceRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.ExportEcsServiceRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportLambdaFunctionRecommendations(request: AwsComputeOptimizer.ExportLambdaFunctionRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports optimization recommendations for Lambda functions. Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one Lambda function export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.exportLambdaFunctionRecommendations({
    xAmzTarget:
      XAmzTargetExportLambdaFunctionRecommendations.ComputeOptimizerServiceExportLambdaFunctionRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .exportLambdaFunctionRecommendations({
    xAmzTarget:
      XAmzTargetExportLambdaFunctionRecommendations.ComputeOptimizerServiceExportLambdaFunctionRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportLambdaFunctionRecommendations](src/models/xamz-target-export-lambda-function-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.exportLambdaFunctionRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.exportLambdaFunctionRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.ExportLambdaFunctionRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAutoScalingGroupRecommendations(request: AwsComputeOptimizer.GetAutoScalingGroupRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Auto Scaling group recommendations. Compute Optimizer generates recommendations for Amazon EC2 Auto Scaling groups that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getAutoScalingGroupRecommendations({
    xAmzTarget:
      XAmzTargetGetAutoScalingGroupRecommendations.ComputeOptimizerServiceGetAutoScalingGroupRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getAutoScalingGroupRecommendations({
    xAmzTarget:
      XAmzTargetGetAutoScalingGroupRecommendations.ComputeOptimizerServiceGetAutoScalingGroupRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAutoScalingGroupRecommendations](src/models/xamz-target-get-auto-scaling-group-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getAutoScalingGroupRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getAutoScalingGroupRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetAutoScalingGroupRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEbsVolumeRecommendations(request: AwsComputeOptimizer.GetEbsVolumeRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEbsVolumeRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations. Compute Optimizer generates recommendations for Amazon EBS volumes that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEbsVolumeRecommendations({
    xAmzTarget: XAmzTargetGetEbsVolumeRecommendations.ComputeOptimizerServiceGetEbsVolumeRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEbsVolumeRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEbsVolumeRecommendations({
    xAmzTarget: XAmzTargetGetEbsVolumeRecommendations.ComputeOptimizerServiceGetEbsVolumeRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEbsVolumeRecommendations](src/models/xamz-target-get-ebs-volume-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEbsVolumeRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEbsVolumeRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEbsVolumeRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEbsVolumeRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEc2InstanceRecommendations(request: AwsComputeOptimizer.GetEc2InstanceRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEc2InstanceRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Amazon EC2 instance recommendations. Compute Optimizer generates recommendations for Amazon Elastic Compute Cloud (Amazon EC2) instances that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEc2InstanceRecommendations({
    xAmzTarget: XAmzTargetGetEc2InstanceRecommendations.ComputeOptimizerServiceGetEc2InstanceRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEc2InstanceRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEc2InstanceRecommendations({
    xAmzTarget: XAmzTargetGetEc2InstanceRecommendations.ComputeOptimizerServiceGetEc2InstanceRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEc2InstanceRecommendations](src/models/xamz-target-get-ec2-instance-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEc2InstanceRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEc2InstanceRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEc2InstanceRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEc2InstanceRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEc2RecommendationProjectedMetrics(request: AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the projected utilization metrics of Amazon EC2 instance recommendations. The Cpu and Memory metrics are the only projected utilization metrics returned when you run this action. Additionally, the Memory metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see Enabling Memory Utilization with the CloudWatch Agent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEc2RecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetEc2RecommendationProjectedMetrics.ComputeOptimizerServiceGetEc2RecommendationProjectedMetrics,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEc2RecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetEc2RecommendationProjectedMetrics.ComputeOptimizerServiceGetEc2RecommendationProjectedMetrics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEc2RecommendationProjectedMetrics](src/models/xamz-target-get-ec2-recommendation-projected-metrics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEc2RecommendationProjectedMetrics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEc2RecommendationProjectedMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEc2RecommendationProjectedMetricsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEcsServiceRecommendationProjectedMetrics(request: AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the projected metrics of Amazon ECS service recommendations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEcsServiceRecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetEcsServiceRecommendationProjectedMetrics.ComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetrics,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEcsServiceRecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetEcsServiceRecommendationProjectedMetrics.ComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetrics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEcsServiceRecommendationProjectedMetrics](src/models/xamz-target-get-ecs-service-recommendation-projected-metrics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEcsServiceRecommendationProjectedMetrics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEcsServiceRecommendationProjectedMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEcsServiceRecommendationProjectedMetricsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEcsServiceRecommendations(request: AwsComputeOptimizer.GetEcsServiceRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEcsServiceRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Amazon ECS service recommendations. Compute Optimizer generates recommendations for Amazon ECS services on Fargate that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEcsServiceRecommendations({
    xAmzTarget: XAmzTargetGetEcsServiceRecommendations.ComputeOptimizerServiceGetEcsServiceRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEcsServiceRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEcsServiceRecommendations({
    xAmzTarget: XAmzTargetGetEcsServiceRecommendations.ComputeOptimizerServiceGetEcsServiceRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEcsServiceRecommendations](src/models/xamz-target-get-ecs-service-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEcsServiceRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEcsServiceRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEcsServiceRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEcsServiceRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEffectiveRecommendationPreferences(request: AwsComputeOptimizer.GetEffectiveRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level. When you create a recommendation preference, you can set its status to Active or Inactive. Use this action to view the recommendation preferences that are in effect, or Active.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEffectiveRecommendationPreferences({
    xAmzTarget:
      XAmzTargetGetEffectiveRecommendationPreferences.ComputeOptimizerServiceGetEffectiveRecommendationPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEffectiveRecommendationPreferences({
    xAmzTarget:
      XAmzTargetGetEffectiveRecommendationPreferences.ComputeOptimizerServiceGetEffectiveRecommendationPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEffectiveRecommendationPreferences](src/models/xamz-target-get-effective-recommendation-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEffectiveRecommendationPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEffectiveRecommendationPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEffectiveRecommendationPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnrollmentStatus(request: AwsComputeOptimizer.GetEnrollmentStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEnrollmentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the enrollment (opt in) status of an account to the Compute Optimizer service. If the account is the management account of an organization, this action also confirms the enrollment status of member accounts of the organization. Use the GetEnrollmentStatusesForOrganization action to get detailed information about the enrollment status of member accounts of an organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEnrollmentStatus({
    xAmzTarget: XAmzTargetGetEnrollmentStatus.ComputeOptimizerServiceGetEnrollmentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEnrollmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEnrollmentStatus({
    xAmzTarget: XAmzTargetGetEnrollmentStatus.ComputeOptimizerServiceGetEnrollmentStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEnrollmentStatus](src/models/xamz-target-get-enrollment-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEnrollmentStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEnrollmentStatusError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEnrollmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEnrollmentStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnrollmentStatusesForOrganization(request: AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account. To get the enrollment status of standalone accounts, use the GetEnrollmentStatus action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getEnrollmentStatusesForOrganization({
    xAmzTarget:
      XAmzTargetGetEnrollmentStatusesForOrganization.ComputeOptimizerServiceGetEnrollmentStatusesForOrganization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getEnrollmentStatusesForOrganization({
    xAmzTarget:
      XAmzTargetGetEnrollmentStatusesForOrganization.ComputeOptimizerServiceGetEnrollmentStatusesForOrganization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEnrollmentStatusesForOrganization](src/models/xamz-target-get-enrollment-statuses-for-organization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getEnrollmentStatusesForOrganization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getEnrollmentStatusesForOrganization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetEnrollmentStatusesForOrganizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLambdaFunctionRecommendations(request: AwsComputeOptimizer.GetLambdaFunctionRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetLambdaFunctionRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Lambda function recommendations. Compute Optimizer generates recommendations for functions that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getLambdaFunctionRecommendations({
    xAmzTarget:
      XAmzTargetGetLambdaFunctionRecommendations.ComputeOptimizerServiceGetLambdaFunctionRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetLambdaFunctionRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getLambdaFunctionRecommendations({
    xAmzTarget:
      XAmzTargetGetLambdaFunctionRecommendations.ComputeOptimizerServiceGetLambdaFunctionRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLambdaFunctionRecommendations](src/models/xamz-target-get-lambda-function-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getLambdaFunctionRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetLambdaFunctionRecommendationsError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getLambdaFunctionRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetLambdaFunctionRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecommendationPreferences(request: AwsComputeOptimizer.GetRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetRecommendationPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns existing recommendation preferences, such as enhanced infrastructure metrics. Use the scope parameter to specify which preferences to return. You can specify to return preferences for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group Amazon Resource Name (ARN). For more information, see Activating enhanced infrastructure metrics in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getRecommendationPreferences({
    xAmzTarget: XAmzTargetGetRecommendationPreferences.ComputeOptimizerServiceGetRecommendationPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetRecommendationPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getRecommendationPreferences({
    xAmzTarget: XAmzTargetGetRecommendationPreferences.ComputeOptimizerServiceGetRecommendationPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRecommendationPreferences](src/models/xamz-target-get-recommendation-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getRecommendationPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetRecommendationPreferencesError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getRecommendationPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetRecommendationPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRecommendationSummaries(request: AwsComputeOptimizer.GetRecommendationSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.GetRecommendationSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the optimization findings for an account. It returns the number of: Amazon EC2 instances in an account that are Underprovisioned, Overprovisioned, or Optimized. EC2Auto Scaling groups in an account that are NotOptimized, or Optimized. Amazon EBS volumes in an account that are NotOptimized, or Optimized. Lambda functions in an account that are NotOptimized, or Optimized. Amazon ECS services in an account that are Underprovisioned, Overprovisioned, or Optimized. Commercial software licenses in an account that are InsufficientMetrics, NotOptimized or Optimized. Amazon Aurora and Amazon RDS databases in an account that are Underprovisioned, Overprovisioned, Optimized, or NotOptimized.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.getRecommendationSummaries({
    xAmzTarget: XAmzTargetGetRecommendationSummaries.ComputeOptimizerServiceGetRecommendationSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.GetRecommendationSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .getRecommendationSummaries({
    xAmzTarget: XAmzTargetGetRecommendationSummaries.ComputeOptimizerServiceGetRecommendationSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRecommendationSummaries](src/models/xamz-target-get-recommendation-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.getRecommendationSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.GetRecommendationSummariesError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.getRecommendationSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.GetRecommendationSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRecommendationPreferences(request: AwsComputeOptimizer.PutRecommendationPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.PutRecommendationPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics. For more information, see Activating enhanced infrastructure metrics in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.putRecommendationPreferences({
    xAmzTarget: XAmzTargetPutRecommendationPreferences.ComputeOptimizerServicePutRecommendationPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.PutRecommendationPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .putRecommendationPreferences({
    xAmzTarget: XAmzTargetPutRecommendationPreferences.ComputeOptimizerServicePutRecommendationPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRecommendationPreferences](src/models/xamz-target-put-recommendation-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.putRecommendationPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.PutRecommendationPreferencesError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.putRecommendationPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.PutRecommendationPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnrollmentStatus(request: AwsComputeOptimizer.UpdateEnrollmentStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsComputeOptimizer.UpdateEnrollmentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer service. If the account is a management account of an organization, this action can also be used to enroll member accounts of the organization. You must have the appropriate permissions to opt in to Compute Optimizer, to view its recommendations, and to opt out. For more information, see Controlling access with Amazon Web Services Identity and Access Management in the Compute Optimizer User Guide. When you opt in, Compute Optimizer automatically creates a service-linked role in your account to access its data. For more information, see Using Service-Linked Roles for Compute Optimizer in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsComputeOptimizer.updateEnrollmentStatus({
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus.ComputeOptimizerServiceUpdateEnrollmentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsComputeOptimizer.UpdateEnrollmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsComputeOptimizer
  .updateEnrollmentStatus({
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus.ComputeOptimizerServiceUpdateEnrollmentStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEnrollmentStatus](src/models/xamz-target-update-enrollment-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsComputeOptimizer.updateEnrollmentStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsComputeOptimizer.UpdateEnrollmentStatusError](src/resources/aws-compute-optimizer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsComputeOptimizer.updateEnrollmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsComputeOptimizer.UpdateEnrollmentStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>exportIdleRecommendations(request: Operations.ExportIdleRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExportIdleRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export optimization recommendations for your idle resources. Recommendations are exported in a comma-separated values (CSV) file, and its metadata in a JavaScript Object Notation (JSON) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one idle resource export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.exportIdleRecommendations({
    xAmzTarget: XAmzTargetExportIdleRecommendations.ComputeOptimizerServiceExportIdleRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExportIdleRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exportIdleRecommendations({
    xAmzTarget: XAmzTargetExportIdleRecommendations.ComputeOptimizerServiceExportIdleRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportIdleRecommendations](src/models/xamz-target-export-idle-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exportIdleRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExportIdleRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exportIdleRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExportIdleRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportLicenseRecommendations(request: Operations.ExportLicenseRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExportLicenseRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export optimization recommendations for your licenses. Recommendations are exported in a comma-separated values (CSV) file, and its metadata in a JavaScript Object Notation (JSON) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one license export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.exportLicenseRecommendations({
    xAmzTarget: XAmzTargetExportLicenseRecommendations.ComputeOptimizerServiceExportLicenseRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExportLicenseRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exportLicenseRecommendations({
    xAmzTarget: XAmzTargetExportLicenseRecommendations.ComputeOptimizerServiceExportLicenseRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportLicenseRecommendations](src/models/xamz-target-export-license-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exportLicenseRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExportLicenseRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exportLicenseRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExportLicenseRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportRdsDatabaseRecommendations(request: Operations.ExportRdsDatabaseRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExportRdsDatabaseRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export optimization recommendations for your Amazon Aurora and Amazon Relational Database Service (Amazon RDS) databases. Recommendations are exported in a comma-separated values (CSV) file, and its metadata in a JavaScript Object Notation (JSON) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see Exporting Recommendations in the Compute Optimizer User Guide. You can have only one Amazon Aurora or RDS export job in progress per Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.exportRdsDatabaseRecommendations({
    xAmzTarget:
      XAmzTargetExportRdsDatabaseRecommendations.ComputeOptimizerServiceExportRdsDatabaseRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExportRdsDatabaseRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exportRdsDatabaseRecommendations({
    xAmzTarget:
      XAmzTargetExportRdsDatabaseRecommendations.ComputeOptimizerServiceExportRdsDatabaseRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportRdsDatabaseRecommendations](src/models/xamz-target-export-rds-database-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exportRdsDatabaseRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExportRdsDatabaseRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exportRdsDatabaseRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExportRdsDatabaseRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnrollmentConfiguration(request: Operations.GetEnrollmentConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEnrollmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current enrollment configuration for Compute Optimizer Automation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEnrollmentConfiguration({
    xAmzTarget:
      XAmzTargetGetEnrollmentConfiguration.ComputeOptimizerAutomationServiceGetEnrollmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEnrollmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEnrollmentConfiguration({
    xAmzTarget:
      XAmzTargetGetEnrollmentConfiguration.ComputeOptimizerAutomationServiceGetEnrollmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEnrollmentConfiguration](src/models/xamz-target-get-enrollment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEnrollmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEnrollmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEnrollmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEnrollmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdleRecommendations(request: Operations.GetIdleRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetIdleRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns idle resource recommendations. Compute Optimizer generates recommendations for idle resources that meet a specific set of requirements. For more information, see Resource requirements in the Compute Optimizer User Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getIdleRecommendations({
    xAmzTarget: XAmzTargetGetIdleRecommendations.ComputeOptimizerServiceGetIdleRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetIdleRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getIdleRecommendations({
    xAmzTarget: XAmzTargetGetIdleRecommendations.ComputeOptimizerServiceGetIdleRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetIdleRecommendations](src/models/xamz-target-get-idle-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getIdleRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetIdleRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getIdleRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetIdleRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseRecommendations(request: Operations.GetLicenseRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetLicenseRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns license recommendations for Amazon EC2 instances that run on a specific license. Compute Optimizer generates recommendations for licenses that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getLicenseRecommendations({
    xAmzTarget: XAmzTargetGetLicenseRecommendations.ComputeOptimizerServiceGetLicenseRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetLicenseRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getLicenseRecommendations({
    xAmzTarget: XAmzTargetGetLicenseRecommendations.ComputeOptimizerServiceGetLicenseRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetLicenseRecommendations](src/models/xamz-target-get-license-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getLicenseRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetLicenseRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getLicenseRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetLicenseRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRdsDatabaseRecommendationProjectedMetrics(request: Operations.GetRdsDatabaseRecommendationProjectedMetricsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRdsDatabaseRecommendationProjectedMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the projected metrics of Aurora and RDS database recommendations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRdsDatabaseRecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics.ComputeOptimizerServiceGetRdsDatabaseRecommendationProjectedMetrics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRdsDatabaseRecommendationProjectedMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRdsDatabaseRecommendationProjectedMetrics({
    xAmzTarget:
      XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics.ComputeOptimizerServiceGetRdsDatabaseRecommendationProjectedMetrics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRdsDatabaseRecommendationProjectedMetrics](src/models/xamz-target-get-rds-database-recommendation-projected-metrics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRdsDatabaseRecommendationProjectedMetrics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRdsDatabaseRecommendationProjectedMetricsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRdsDatabaseRecommendationProjectedMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRdsDatabaseRecommendationProjectedMetricsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRdsDatabaseRecommendations(request: Operations.GetRdsDatabaseRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetRdsDatabaseRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Amazon Aurora and RDS database recommendations. Compute Optimizer generates recommendations for Amazon Aurora and RDS databases that meet a specific set of requirements. For more information, see the Supported resources and requirements in the Compute Optimizer User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getRdsDatabaseRecommendations({
    xAmzTarget: XAmzTargetGetRdsDatabaseRecommendations.ComputeOptimizerServiceGetRdsDatabaseRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRdsDatabaseRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRdsDatabaseRecommendations({
    xAmzTarget: XAmzTargetGetRdsDatabaseRecommendations.ComputeOptimizerServiceGetRdsDatabaseRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRdsDatabaseRecommendations](src/models/xamz-target-get-rds-database-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRdsDatabaseRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetRdsDatabaseRecommendationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRdsDatabaseRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetRdsDatabaseRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationEventSteps(request: Operations.ListAutomationEventStepsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAutomationEventStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the steps for a specific automation event. You can only list steps for events created within the past year.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAutomationEventSteps({
    xAmzTarget: XAmzTargetListAutomationEventSteps.ComputeOptimizerAutomationServiceListAutomationEventSteps,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAutomationEventStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAutomationEventSteps({
    xAmzTarget: XAmzTargetListAutomationEventSteps.ComputeOptimizerAutomationServiceListAutomationEventSteps,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationEventSteps](src/models/xamz-target-list-automation-event-steps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAutomationEventSteps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAutomationEventStepsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAutomationEventSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAutomationEventStepsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationEventSummaries(request: Operations.ListAutomationEventSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAutomationEventSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a summary of automation events based on specified filters. Only events created within the past year will be included in the summary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAutomationEventSummaries({
    xAmzTarget:
      XAmzTargetListAutomationEventSummaries.ComputeOptimizerAutomationServiceListAutomationEventSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAutomationEventSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAutomationEventSummaries({
    xAmzTarget:
      XAmzTargetListAutomationEventSummaries.ComputeOptimizerAutomationServiceListAutomationEventSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationEventSummaries](src/models/xamz-target-list-automation-event-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAutomationEventSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAutomationEventSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAutomationEventSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAutomationEventSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationRulePreview(request: Operations.ListAutomationRulePreviewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAutomationRulePreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a preview of the recommended actions that match your Automation rule's configuration and criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAutomationRulePreview({
    xAmzTarget:
      XAmzTargetListAutomationRulePreview.ComputeOptimizerAutomationServiceListAutomationRulePreview,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAutomationRulePreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAutomationRulePreview({
    xAmzTarget:
      XAmzTargetListAutomationRulePreview.ComputeOptimizerAutomationServiceListAutomationRulePreview,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationRulePreview](src/models/xamz-target-list-automation-rule-preview.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAutomationRulePreview(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAutomationRulePreviewError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAutomationRulePreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAutomationRulePreviewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAutomationRulePreviewSummaries(request: Operations.ListAutomationRulePreviewSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAutomationRulePreviewSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a summary of the recommended actions that match your rule preview configuration and criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAutomationRulePreviewSummaries({
    xAmzTarget:
      XAmzTargetListAutomationRulePreviewSummaries.ComputeOptimizerAutomationServiceListAutomationRulePreviewSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAutomationRulePreviewSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAutomationRulePreviewSummaries({
    xAmzTarget:
      XAmzTargetListAutomationRulePreviewSummaries.ComputeOptimizerAutomationServiceListAutomationRulePreviewSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAutomationRulePreviewSummaries](src/models/xamz-target-list-automation-rule-preview-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAutomationRulePreviewSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAutomationRulePreviewSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAutomationRulePreviewSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAutomationRulePreviewSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecommendedActionSummaries(request: Operations.ListRecommendedActionSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRecommendedActionSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a summary of recommended actions based on specified filters. Management accounts and delegated administrators can retrieve recommended actions that include associated member accounts. You can associate a member account using AssociateAccounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRecommendedActionSummaries({
    xAmzTarget:
      XAmzTargetListRecommendedActionSummaries.ComputeOptimizerAutomationServiceListRecommendedActionSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRecommendedActionSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRecommendedActionSummaries({
    xAmzTarget:
      XAmzTargetListRecommendedActionSummaries.ComputeOptimizerAutomationServiceListRecommendedActionSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRecommendedActionSummaries](src/models/xamz-target-list-recommended-action-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRecommendedActionSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRecommendedActionSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRecommendedActionSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRecommendedActionSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecommendedActions(request: Operations.ListRecommendedActionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRecommendedActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the recommended actions based that match specified filters. Management accounts and delegated administrators can retrieve recommended actions that include associated member accounts. You can associate a member account using AssociateAccounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRecommendedActions({
    xAmzTarget: XAmzTargetListRecommendedActions.ComputeOptimizerAutomationServiceListRecommendedActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRecommendedActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRecommendedActions({
    xAmzTarget: XAmzTargetListRecommendedActions.ComputeOptimizerAutomationServiceListRecommendedActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRecommendedActions](src/models/xamz-target-list-recommended-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRecommendedActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRecommendedActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRecommendedActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRecommendedActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.ComputeOptimizerAutomationServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.ComputeOptimizerAutomationServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollbackAutomationEvent(request: Operations.RollbackAutomationEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RollbackAutomationEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a rollback for a completed automation event. Management accounts and delegated administrators can only initiate a rollback for events belonging to associated member accounts. You can associate a member account using AssociateAccounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rollbackAutomationEvent({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerOperationsApi.ComputeOptimizerAutomationServiceRollbackAutomationEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RollbackAutomationEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rollbackAutomationEvent({
    xAmzTarget:
      XAmzTargetAwsComputeOptimizerOperationsApi.ComputeOptimizerAutomationServiceRollbackAutomationEvent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsComputeOptimizerOperationsApi](src/models/xamz-target-aws-compute-optimizer-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rollbackAutomationEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RollbackAutomationEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rollbackAutomationEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RollbackAutomationEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({
    xAmzTarget: XAmzTargetTagResource.ComputeOptimizerAutomationServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.ComputeOptimizerAutomationServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.ComputeOptimizerAutomationServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.ComputeOptimizerAutomationServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnrollmentConfiguration(request: Operations.UpdateEnrollmentConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateEnrollmentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates your account’s Compute Optimizer Automation enrollment configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateEnrollmentConfiguration({
    xAmzTarget:
      XAmzTargetUpdateEnrollmentConfiguration.ComputeOptimizerAutomationServiceUpdateEnrollmentConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateEnrollmentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateEnrollmentConfiguration({
    xAmzTarget:
      XAmzTargetUpdateEnrollmentConfiguration.ComputeOptimizerAutomationServiceUpdateEnrollmentConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEnrollmentConfiguration](src/models/xamz-target-update-enrollment-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateEnrollmentConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateEnrollmentConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateEnrollmentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateEnrollmentConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonComputeOptimizerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

