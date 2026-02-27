import { Router } from 'express';
import authRoutes from './auth.routes.js';
import workflowRoutes from './workflow.routes.js';
import executionRoutes from './execution.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/workflows', workflowRoutes);
router.use('/executions', executionRoutes);

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'autopilot', timestamp: new Date().toISOString() });
});

export default router;
