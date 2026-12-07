import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsComputeOptimizerAutomationEventApiSchema,
  type XAmzTargetAwsComputeOptimizerAutomationEventApi,
} from "../models/xamz-target-aws-compute-optimizer-automation-event-api.js";
import {
  xAmzTargetListAutomationEventsSchema,
  type XAmzTargetListAutomationEvents,
} from "../models/xamz-target-list-automation-events.js";
import {
  xAmzTargetStartAutomationEventSchema,
  type XAmzTargetStartAutomationEvent,
} from "../models/xamz-target-start-automation-event.js";
import type { Servers } from "../servers.js";

export class AutomationEventApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Automation Event
   *
   * @remarks
   * Retrieves details about a specific automation event.
   *
   * @returns Success
   *
   * @throws {@link AutomationEventApi.GetAutomationEventError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAutomationEvent(
    request: AutomationEventApi.GetAutomationEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationEventApi.GetAutomationEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAutomationEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsComputeOptimizerAutomationEventApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationEventApi.GetAutomationEventError,
      },
      options,
    );
  }

  /**
   * List Automation Events
   *
   * @remarks
   * Lists automation events based on specified filters. You can retrieve events that were created
   * within the past year.
   *
   * @returns Success
   *
   * @throws {@link AutomationEventApi.ListAutomationEventsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAutomationEvents(
    request: AutomationEventApi.ListAutomationEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationEventApi.ListAutomationEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAutomationEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAutomationEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationEventApi.ListAutomationEventsError,
      },
      options,
    );
  }

  /**
   * Start Automation Event
   *
   * @remarks
   * Initiates a one-time, on-demand automation for the specified recommended action. Management
   * accounts and delegated administrators can only initiate recommended actions for associated
   * member accounts. You can associate a member account using AssociateAccounts.
   *
   * @returns Success
   *
   * @throws {@link AutomationEventApi.StartAutomationEventError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAutomationEvent(
    request: AutomationEventApi.StartAutomationEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutomationEventApi.StartAutomationEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartAutomationEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartAutomationEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutomationEventApi.StartAutomationEventError,
      },
      options,
    );
  }
}

export namespace AutomationEventApi {
  export type GetAutomationEventRequestParams = {
    xAmzTarget: XAmzTargetAwsComputeOptimizerAutomationEventApi;
  };

  export class GetAutomationEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutomationEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAutomationEventsRequestParams = {
    xAmzTarget: XAmzTargetListAutomationEvents;
  };

  export class ListAutomationEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAutomationEventsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartAutomationEventRequestParams = {
    xAmzTarget: XAmzTargetStartAutomationEvent;
  };

  export class StartAutomationEventError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartAutomationEventError> = [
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
}
