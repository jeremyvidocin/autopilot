import sequelize from '../config/database.js';
import { User } from './user.model.js';
import { Workflow } from './workflow.model.js';
import { Execution } from './execution.model.js';
import { ExecutionLog } from './execution-log.model.js';

// Associations
User.hasMany(Workflow, { foreignKey: 'user_id', as: 'workflows' });
Workflow.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Workflow.hasMany(Execution, { foreignKey: 'workflow_id', as: 'executions' });
Execution.belongsTo(Workflow, { foreignKey: 'workflow_id', as: 'workflow' });

Execution.hasMany(ExecutionLog, { foreignKey: 'execution_id', as: 'logs' });
ExecutionLog.belongsTo(Execution, { foreignKey: 'execution_id', as: 'execution' });

export { sequelize, User, Workflow, Execution, ExecutionLog };
