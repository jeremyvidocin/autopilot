import { body, validationResult } from 'express-validator';

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
};

export const validateWorkflow = [
  body('name').notEmpty().withMessage('Nom requis'),
  body('trigger_type')
    .isIn(['manual', 'webhook', 'cron'])
    .withMessage('Type de trigger invalide'),
  handleValidation,
];
