import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

export const ExecutionLog = sequelize.define('ExecutionLog', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  execution_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  node_id: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  node_type: {
    type: DataTypes.STRING(30),
  },
  node_label: {
    type: DataTypes.STRING(100),
  },
  status: {
    type: DataTypes.ENUM('running', 'success', 'failed', 'skipped'),
    defaultValue: 'running',
  },
  input_data: {
    type: DataTypes.JSONB,
  },
  output_data: {
    type: DataTypes.JSONB,
  },
  error: {
    type: DataTypes.TEXT,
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
  tableName: 'execution_logs',
});
