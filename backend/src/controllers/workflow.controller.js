import { workflowService } from '../services/workflow.service.js';

export const workflowController = {
  async getAll(req, res, next) {
    try {
      const workflows = await workflowService.getAll(req.user.id);
      res.json({ workflows });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const workflow = await workflowService.getById(req.params.id, req.user.id);
      res.json({ workflow });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const workflow = await workflowService.create(req.body, req.user.id);
      res.status(201).json({ workflow });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const workflow = await workflowService.update(req.params.id, req.body, req.user.id);
      res.json({ workflow });
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      await workflowService.delete(req.params.id, req.user.id);
      res.json({ message: 'Workflow supprimé' });
    } catch (err) {
      next(err);
    }
  },

  async execute(req, res, next) {
    try {
      const execution = await workflowService.execute(req.params.id, req.user.id, req.body);
      res.json({ execution });
    } catch (err) {
      next(err);
    }
  },

  async webhook(req, res, next) {
    try {
      const execution = await workflowService.executeByWebhookId(req.params.webhookId, req.body);
      res.json({ execution });
    } catch (err) {
      next(err);
    }
  },
};
