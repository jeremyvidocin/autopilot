import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import sequelize from '../config/database.js';
import '../models/index.js';

const { User, Workflow } = sequelize.models;

async function seed() {
  console.log('🌱 Seeding database...');
  await sequelize.sync({ force: true });

  const password = await bcrypt.hash('demo123', 10);
  const user = await User.create({
    id: uuidv4(),
    email: 'demo@autopilot.dev',
    password,
    first_name: 'Demo',
    last_name: 'User',
  });

  // Workflow 1: API Health Checker
  await Workflow.create({
    id: uuidv4(),
    user_id: user.id,
    name: 'API Health Checker',
    description: 'Vérifie la disponibilité d\'une API et logge le résultat',
    status: 'active',
    trigger_type: 'manual',
    trigger_config: {},
    nodes: [
      {
        id: 'trigger-1',
        type: 'trigger_manual',
        position: { x: 250, y: 0 },
        data: { label: 'Déclenchement manuel', config: {} },
      },
      {
        id: 'http-1',
        type: 'http_request',
        position: { x: 250, y: 150 },
        data: {
          label: 'GET API Status',
          config: { url: 'https://jsonplaceholder.typicode.com/posts/1', method: 'GET' },
        },
      },
      {
        id: 'condition-1',
        type: 'condition',
        position: { x: 250, y: 300 },
        data: {
          label: 'Status OK ?',
          config: { field: 'status', operator: 'equals', value: '200' },
        },
      },
      {
        id: 'log-success',
        type: 'log',
        position: { x: 80, y: 470 },
        data: { label: '✅ API OK', config: { message: 'API is healthy! Status: {{status}}' } },
      },
      {
        id: 'log-fail',
        type: 'log',
        position: { x: 420, y: 470 },
        data: { label: '❌ API Down', config: { message: 'API is down! Status: {{status}}' } },
      },
    ],
    edges: [
      { id: 'e1', source: 'trigger-1', target: 'http-1', animated: true },
      { id: 'e2', source: 'http-1', target: 'condition-1', animated: true },
      { id: 'e3', source: 'condition-1', target: 'log-success', sourceHandle: 'true', animated: true },
      { id: 'e4', source: 'condition-1', target: 'log-fail', sourceHandle: 'false', animated: true },
    ],
  });

  // Workflow 2: Data Transform Pipeline
  await Workflow.create({
    id: uuidv4(),
    user_id: user.id,
    name: 'Data Transform Pipeline',
    description: 'Récupère des données, les transforme et les log',
    status: 'active',
    trigger_type: 'webhook',
    trigger_config: { webhookId: 'demo-webhook-123' },
    nodes: [
      {
        id: 'trigger-1',
        type: 'trigger_webhook',
        position: { x: 250, y: 0 },
        data: { label: 'Webhook Trigger', config: { webhookId: 'demo-webhook-123' } },
      },
      {
        id: 'http-1',
        type: 'http_request',
        position: { x: 250, y: 150 },
        data: {
          label: 'Fetch Users',
          config: { url: 'https://jsonplaceholder.typicode.com/users', method: 'GET' },
        },
      },
      {
        id: 'transform-1',
        type: 'transform',
        position: { x: 250, y: 300 },
        data: {
          label: 'Extract Names',
          config: { expression: '{ users: data.data.slice(0, 3).map(u => u.name), count: data.data.length }' },
        },
      },
      {
        id: 'log-1',
        type: 'log',
        position: { x: 250, y: 450 },
        data: { label: 'Log Result', config: { message: 'Found {{count}} users' } },
      },
    ],
    edges: [
      { id: 'e1', source: 'trigger-1', target: 'http-1', animated: true },
      { id: 'e2', source: 'http-1', target: 'transform-1', animated: true },
      { id: 'e3', source: 'transform-1', target: 'log-1', animated: true },
    ],
  });

  // Workflow 3: Scheduled Monitor
  await Workflow.create({
    id: uuidv4(),
    user_id: user.id,
    name: 'Scheduled Monitor',
    description: 'Vérifie un endpoint toutes les 5 minutes',
    status: 'inactive',
    trigger_type: 'cron',
    trigger_config: { expression: '*/5 * * * *' },
    nodes: [
      {
        id: 'trigger-1',
        type: 'trigger_cron',
        position: { x: 250, y: 0 },
        data: { label: 'Every 5 min', config: { expression: '*/5 * * * *' } },
      },
      {
        id: 'http-1',
        type: 'http_request',
        position: { x: 250, y: 150 },
        data: {
          label: 'Ping API',
          config: { url: 'https://jsonplaceholder.typicode.com/todos/1', method: 'GET' },
        },
      },
      {
        id: 'log-1',
        type: 'log',
        position: { x: 250, y: 300 },
        data: { label: 'Log Ping', config: { message: 'Ping result: status {{status}}' } },
      },
    ],
    edges: [
      { id: 'e1', source: 'trigger-1', target: 'http-1', animated: true },
      { id: 'e2', source: 'http-1', target: 'log-1', animated: true },
    ],
  });

  console.log('✅ Seed complete!');
  console.log('   Demo account: demo@autopilot.dev / demo123');
  console.log('   3 workflows created');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
