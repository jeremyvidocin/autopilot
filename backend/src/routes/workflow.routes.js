import { Router } from 'express';
import { workflowController } from '../controllers/workflow.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', workflowController.getAll);
router.post('/', workflowController.create);
router.get('/:id', workflowController.getById);
router.put('/:id', workflowController.update);
router.delete('/:id', workflowController.delete);
router.post('/:id/execute', workflowController.execute);

export default router;
