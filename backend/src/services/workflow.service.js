import { v4 as uuidv4 } from 'uuid';
import { Workflow, Execution, ExecutionLog } from '../models/index.js';
import { executor } from '../engine/executor.js';
import { scheduler } from '../engine/scheduler.js';
import { ApiError } from '../utils/ApiError.js';

export const workflowService = {
  async getAll(userId) {
    return Workflow.findAll({
      where: { user_id: userId },
      order: [['updated_at', 'DESC']],
    });
  },

  async getById(id, userId) {
    const workflow = await Workflow.findOne({ where: { id, user_id: userId } });
    if (!workflow) throw ApiError.notFound('Workflow introuvable');
    return workflow;
  },

  async create(data, userId) {
    const workflow = await Workflow.create({
      id: uuidv4(),
      user_id: userId,
      name: data.name,
      description: data.description,
      status: data.status || 'draft',
      trigger_type: data.trigger_type || 'manual',
      trigger_config: data.trigger_config || {},
      nodes: data.nodes || [],
      edges: data.edges || [],
    });

    if (workflow.status === 'active' && workflow.trigger_type === 'cron') {
      scheduler.schedule(workflow);
    }

    return workflow;
  },

  async update(id, data, userId) {
    const workflow = await this.getById(id, userId);

    // Unschedule old cron if needed
    if (workflow.trigger_type === 'cron') {
      scheduler.unschedule(workflow.id);
    }

    await workflow.update(data);

    // Reschedule if active cron
    if (workflow.status === 'active' && workflow.trigger_type === 'cron') {
      scheduler.schedule(workflow);
    }

    return workflow;
  },

  async delete(id, userId) {
    const workflow = await this.getById(id, userId);
    scheduler.unschedule(workflow.id);
    await workflow.destroy();
  },

  async execute(id, userId, inputData = {}, triggerType = 'manual') {
    const workflow = await this.getById(id, userId);
    const execution = await executor.execute(workflow, triggerType, inputData);
    return execution;
  },

  async executeByWebhookId(webhookId, inputData = {}) {
    const workflows = await Workflow.findAll({
      where: { status: 'active', trigger_type: 'webhook' },
    });

    const matched = workflows.find((w) => w.trigger_config?.webhookId === webhookId);
    if (!matched) throw ApiError.notFound('Webhook introuvable');

    return executor.execute(matched, 'webhook', inputData);
  },
};
