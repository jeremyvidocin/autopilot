import app from './app.js';
import config from './config/index.js';
import { sequelize } from './models/index.js';
import { scheduler } from './engine/scheduler.js';

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    await sequelize.sync({ alter: true });
    console.log('✅ Models synchronized');

    // Load active cron workflows
    await scheduler.loadActiveWorkflows();

    app.listen(config.port, () => {
      console.log(`🚀 AutoPilot running on http://localhost:${config.port}`);
      console.log(`📚 API Docs: http://localhost:${config.port}/api/docs`);
    });
  } catch (err) {
    console.error('❌ Failed to start:', err);
    process.exit(1);
  }
}

start();
