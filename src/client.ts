import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Account } from "./resources/account.js";
import { AutomationEventApi } from "./resources/automation-event-api.js";
import { AutomationRuleApi } from "./resources/automation-rule-api.js";
import { AwsComputeOptimizer } from "./resources/aws-compute-optimizer.js";
import { Operations } from "./resources/operations.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Compute Optimizer. 3 operation(s).
 */
export class AmazonComputeOptimizerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #account?: Account;
  #automationEventApi?: AutomationEventApi;
  #automationRuleApi?: AutomationRuleApi;
  #awsComputeOptimizer?: AwsComputeOptimizer;
  #operations?: Operations;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_COMPUTE_OPTIMIZER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonComputeOptimizerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  get automationEventApi(): AutomationEventApi {
    return (this.#automationEventApi ??= new AutomationEventApi(this.#rawClient, this.#servers, this.#auth));
  }

  get automationRuleApi(): AutomationRuleApi {
    return (this.#automationRuleApi ??= new AutomationRuleApi(this.#rawClient, this.#servers, this.#auth));
  }

  get awsComputeOptimizer(): AwsComputeOptimizer {
    return (this.#awsComputeOptimizer ??= new AwsComputeOptimizer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }
}
