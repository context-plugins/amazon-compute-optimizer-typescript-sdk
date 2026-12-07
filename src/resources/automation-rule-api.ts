import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsComputeOptimizerAutomationRuleApiSchema,
  type XAmzTargetAwsComputeOptimizerAutomationRuleApi,
} from "../models/xamz-target-aws-compute-optimizer-automation-rule-api.js";
import {
  xAmzTargetDeleteAutomationRuleSchema,
  type XAmzTargetDeleteAutomationRule,
} from "../models/xamz-target-delete-automation-rule.js";
import {
  xAmzTargetGetAutomationRuleSchema,
  type XAmzTargetGetAutomationRule,
} from "../models/xamz-target-get-automation-rule.js";
import {
  xAmzTargetListAutomationRulesSchema,
  type XAmzTargetListAutomationRules,
} from "../models/xamz-target-list-automation-rules.js";
import {
  xAmzTargetUpdateAutomationRuleSchema,
  type XAmzTargetUpdateAutomationRule,
} from "../models/xamz-target-update-automation-rule.js";
import type { Servers } from "../servers.js";

export class AutomationRuleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Automation Rule
   *
   * @remarks
   * Creates a new automation rule to apply recommended actions to resources based on specified
   * criteria.
   *
   * @returns Success
   *
   * @throws {@link AutomationRuleApi.CreateAutomationRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAutomationRule(
    request: AutomationRuleApi.CreateAutomationRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationRuleApi.CreateAutomationRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAutomationRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsComputeOptimizerAutomationRuleApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationRuleApi.CreateAutomationRuleError,
      },
      options,
    );
  }

  /**
   * Delete Automation Rule
   *
   * @remarks
   * Deletes an existing automation rule.
   *
   * @returns Success
   *
   * @throws {@link AutomationRuleApi.DeleteAutomationRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAutomationRule(
    request: AutomationRuleApi.DeleteAutomationRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationRuleApi.DeleteAutomationRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAutomationRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAutomationRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationRuleApi.DeleteAutomationRuleError,
      },
      options,
    );
  }

  /**
   * Get Automation Rule
   *
   * @remarks
   * Retrieves details about a specific automation rule.
   *
   * @returns Success
   *
   * @throws {@link AutomationRuleApi.GetAutomationRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAutomationRule(
    request: AutomationRuleApi.GetAutomationRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationRuleApi.GetAutomationRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAutomationRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAutomationRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationRuleApi.GetAutomationRuleError,
      },
      options,
    );
  }

  /**
   * List Automation Rules
   *
   * @remarks
   * Lists the automation rules that match specified filters.
   *
   * @returns Success
   *
   * @throws {@link AutomationRuleApi.ListAutomationRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationRules(
    request: AutomationRuleApi.ListAutomationRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationRuleApi.ListAutomationRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAutomationRulesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationRuleApi.ListAutomationRulesError,
      },
      options,
    );
  }

  /**
   * Update Automation Rule
   *
   * @remarks
   * Updates an existing automation rule.
   *
   * @returns Success
   *
   * @throws {@link AutomationRuleApi.UpdateAutomationRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAutomationRule(
    request: AutomationRuleApi.UpdateAutomationRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationRuleApi.UpdateAutomationRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAutomationRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAutomationRuleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationRuleApi.UpdateAutomationRuleError,
      },
      options,
    );
  }
}

export namespace AutomationRuleApi {
  export type CreateAutomationRuleRequestParams = {
    xAmzTarget: XAmzTargetAwsComputeOptimizerAutomationRuleApi;
  };

  export class CreateAutomationRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutomationRuleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAutomationRuleRequestParams = {
    xAmzTarget: XAmzTargetDeleteAutomationRule;
  };

  export class DeleteAutomationRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutomationRuleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetAutomationRuleRequestParams = {
    xAmzTarget: XAmzTargetGetAutomationRule;
  };

  export class GetAutomationRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomationRuleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationRulesRequestParams = {
    xAmzTarget: XAmzTargetListAutomationRules;
  };

  export class ListAutomationRulesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationRulesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAutomationRuleRequestParams = {
    xAmzTarget: XAmzTargetUpdateAutomationRule;
  };

  export class UpdateAutomationRuleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutomationRuleError> = [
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
