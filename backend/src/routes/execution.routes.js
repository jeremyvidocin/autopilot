import { Router } from 'express';
import { executionController } from '../controllers/execution.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', executionController.getAll);
router.get('/:id', executionController.getById);

export default router;
