import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AutoPilot API',
      version: '1.0.0',
      description: 'Visual Workflow Automation Engine — API Documentation',
    },
    servers: [{ url: 'http://localhost:5001', description: 'Development' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {
        Workflow: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string' },
            description: { type: 'string' },
            status: { type: 'string', enum: ['active', 'inactive', 'draft'] },
            trigger_type: { type: 'string', enum: ['manual', 'webhook', 'cron'] },
            trigger_config: { type: 'object' },
            nodes: { type: 'array' },
            edges: { type: 'array' },
          },
        },
        Execution: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            workflow_id: { type: 'string', format: 'uuid' },
            status: { type: 'string', enum: ['running', 'success', 'failed'] },
            trigger_type: { type: 'string' },
            duration_ms: { type: 'integer' },
            started_at: { type: 'string', format: 'date-time' },
            finished_at: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

export default swaggerJsdoc(options);
