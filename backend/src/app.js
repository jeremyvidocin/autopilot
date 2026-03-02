import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import routes from './routes/index.js';
import { workflowController } from './controllers/workflow.controller.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5174',
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json());

// Swagger docs
app.use(
  '/api/docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'AutoPilot API Docs',
  })
);

// API routes
app.use('/api', routes);

// Webhook endpoint (no auth — external services call this)
app.post('/api/webhooks/:webhookId', workflowController.webhook);

// Root redirect
app.get('/', (_req, res) => res.redirect('/api/docs'));

// Error handler
app.use(errorHandler);

export default app;
