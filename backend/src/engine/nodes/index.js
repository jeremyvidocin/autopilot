import { httpNode } from './http.node.js';
import { transformNode } from './transform.node.js';
import { conditionNode } from './condition.node.js';
import { delayNode } from './delay.node.js';
import { logNode } from './log.node.js';

export const nodeHandlers = {
  // Triggers — just pass data through
  trigger_manual: async (_config, data) => ({ ...data, trigger: 'manual', triggeredAt: new Date().toISOString() }),
  trigger_webhook: async (_config, data) => ({ ...data, trigger: 'webhook', triggeredAt: new Date().toISOString() }),
  trigger_cron: async (_config, data) => ({ ...data, trigger: 'cron', triggeredAt: new Date().toISOString() }),

  // Actions
  http_request: httpNode,
  transform: transformNode,
  condition: conditionNode,
  delay: delayNode,
  log: logNode,
};
