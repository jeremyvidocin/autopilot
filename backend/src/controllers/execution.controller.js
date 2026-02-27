import { Execution, ExecutionLog, Workflow } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';

export const executionController = {
  async getAll(req, res, next) {
    try {
      const executions = await Execution.findAll({
        include: [
          {
            model: Workflow,
            as: 'workflow',
            attributes: ['name'],
            where: { user_id: req.user.id },
            required: true,
          },
        ],
        order: [['started_at', 'DESC']],
        limit: 50,
      });

      res.json({ executions });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const execution = await Execution.findByPk(req.params.id, {
        include: [{ model: Workflow, as: 'workflow', attributes: ['name'] }],
      });

      if (!execution) throw ApiError.notFound('Exécution introuvable');

      const logs = await ExecutionLog.findAll({
        where: { execution_id: execution.id },
        order: [['started_at', 'ASC']],
      });

      res.json({ execution, logs });
    } catch (err) {
      next(err);
    }
  },
};
