import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

export const Workflow = sequelize.define('Workflow', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'draft'),
    defaultValue: 'draft',
  },
  trigger_type: {
    type: DataTypes.ENUM('manual', 'webhook', 'cron'),
    defaultValue: 'manual',
  },
  trigger_config: {
    type: DataTypes.JSONB,
    defaultValue: {},
  },
  nodes: {
    type: DataTypes.JSONB,
    defaultValue: [],
  },
  edges: {
    type: DataTypes.JSONB,
    defaultValue: [],
  },
}, {
  tableName: 'workflows',
});
