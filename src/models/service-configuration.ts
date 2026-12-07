import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingConfigurationSchema,
  type AutoScalingConfiguration,
} from "./auto-scaling-configuration.js";
import { containerConfigurationSchema, type ContainerConfiguration } from "./container-configuration.js";

export type ServiceConfiguration = {
  /** The amount of memory used by the tasks in the Amazon ECS service. */
  memory?: number;
  /** The number of CPU units used by the tasks in the Amazon ECS service. */
  cpu?: number;
  /** The container configurations within a task of an Amazon ECS service. */
  containerConfigurations?: ContainerConfiguration[];
  /**
   * Describes the Auto Scaling configuration methods for an Amazon ECS service. This affects the
   * generated recommendations. For example, if Auto Scaling is configured on a service’s CPU, then
   * Compute Optimizer doesn’t generate CPU size recommendations. The Auto Scaling configuration
   * methods include: TARGET_TRACKING_SCALING_CPU — If the Amazon ECS service is configured to use
   * target scaling on CPU, Compute Optimizer doesn't generate CPU recommendations.
   * TARGET_TRACKING_SCALING_MEMORY — If the Amazon ECS service is configured to use target scaling
   * on memory, Compute Optimizer doesn't generate memory
   */
  autoScalingConfiguration?: AutoScalingConfiguration;
  /** The task definition ARN used by the tasks in the Amazon ECS service. */
  taskDefinitionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceConfigurationSchema: Schema<ServiceConfiguration> = s.object<ServiceConfiguration>(
  {
    memory: s.optional(s.int()),
    cpu: s.optional(s.int()),
    containerConfigurations: s.optional(s.array(s.lazy(() => containerConfigurationSchema))),
    autoScalingConfiguration: s.optional(s.lazy(() => autoScalingConfigurationSchema)),
    taskDefinitionArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
