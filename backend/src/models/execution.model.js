import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

export const Execution = sequelize.define('Execution', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  workflow_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('running', 'success', 'failed', 'cancelled'),
    defaultValue: 'running',
  },
  trigger_type: {
    type: DataTypes.STRING(20),
    defaultValue: 'manual',
  },
  input_data: {
    type: DataTypes.JSONB,
    defaultValue: {},
  },
  started_at: {
    type: DataTypes.DATE,
  },
  finished_at: {
    type: DataTypes.DATE,
  },
  duration_ms: {
    type: DataTypes.INTEGER,
  },
}, {
  tableName: 'executions',
});
