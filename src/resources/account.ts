import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDisassociateAccountsSchema,
  type XAmzTargetDisassociateAccounts,
} from "../models/xamz-target-disassociate-accounts.js";
import {
  xAmzTargetListAccountsSchema,
  type XAmzTargetListAccounts,
} from "../models/xamz-target-list-accounts.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Account {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Accounts
   *
   * @remarks
   * Associates one or more member accounts with your organization's management account, enabling
   * centralized implementation of optimization actions across those accounts. Once associated, the
   * management account (or a delegated administrator) can apply recommended actions to the member
   * account. When you associate a member account, its organization rule mode is automatically set
   * to "Any allowed," which permits the management account to create Automation rules that
   * automatically apply actions to that account. If the member account has not previously enabled
   * the Automation feature, the association process automatically enables it. Only the management
   * account or a delegated administrator can perform this action.
   *
   * @returns Success
   *
   * @throws {@link Account.AssociateAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateAccounts(
    request: Account.AssociateAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.AssociateAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.AssociateAccountsError,
      },
      options,
    );
  }

  /**
   * Disassociate Accounts
   *
   * @remarks
   * Disassociates member accounts from your organization's management account, removing centralized
   * automation capabilities. Once disassociated, organization rules no longer apply to the member
   * account, and the management account (or delegated administrator) cannot create Automation rules
   * for that account. Only the management account or a delegated administrator can perform this
   * action.
   *
   * @returns Success
   *
   * @throws {@link Account.DisassociateAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateAccounts(
    request: Account.DisassociateAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.DisassociateAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateAccountsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.DisassociateAccountsError,
      },
      options,
    );
  }

  /**
   * List Accounts
   *
   * @remarks
   * Lists the accounts in your organization that are enrolled in Compute Optimizer and whether they
   * have enabled Automation. Only the management account or a delegated administrator can perform
   * this action.
   *
   * @returns Success
   *
   * @throws {@link Account.ListAccountsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonComputeOptimizerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAccounts(
    request: Account.ListAccountsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.ListAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAccounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAccountsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.ListAccountsError,
      },
      options,
    );
  }
}

export namespace Account {
  export type AssociateAccountsRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class AssociateAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAccountsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateAccountsRequestParams = {
    xAmzTarget: XAmzTargetDisassociateAccounts;
  };

  export class DisassociateAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAccountsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountsRequestParams = {
    xAmzTarget: XAmzTargetListAccounts;
  };

  export class ListAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
