import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsComputeOptimizerAwsComputeOptimizerApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://aco-automation.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsComputeOptimizerAwsComputeOptimizerApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://compute-optimizer.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsComputeOptimizerAwsComputeOptimizerApi: resolveBaseUrl(
      defaultAwsComputeOptimizerAwsComputeOptimizerApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsComputeOptimizerAwsComputeOptimizerApi: (subPath) => ({
      baseUrl: base.defaultAwsComputeOptimizerAwsComputeOptimizerApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsComputeOptimizerAwsComputeOptimizerApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsComputeOptimizerAwsComputeOptimizerApi.baseUrl.decode(
      options.serverOptions?.defaultAwsComputeOptimizerAwsComputeOptimizerApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsComputeOptimizerAwsComputeOptimizerApi.region.decode(
        options.serverOptions?.defaultAwsComputeOptimizerAwsComputeOptimizerApi?.region,
      ),
    },
  };
}
