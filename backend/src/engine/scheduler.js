import cron from 'node-cron';
import { Workflow } from '../models/index.js';
import { executor } from './executor.js';

class WorkflowScheduler {
  constructor() {
    this.jobs = new Map(); // workflowId → cron job
  }

  /**
   * Load and schedule all active cron workflows on startup
   */
  async loadActiveWorkflows() {
    try {
      const workflows = await Workflow.findAll({
        where: { status: 'active', trigger_type: 'cron' },
      });

      for (const workflow of workflows) {
        this.schedule(workflow);
      }

      console.log(`⏰ ${workflows.length} cron workflow(s) scheduled`);
    } catch (err) {
      console.error('Failed to load cron workflows:', err.message);
    }
  }

  /**
   * Schedule a single workflow for cron execution
   */
  schedule(workflow) {
    const expression = workflow.trigger_config?.expression;

    if (!expression || !cron.validate(expression)) {
      console.warn(`⚠️  Invalid cron for workflow ${workflow.id}: ${expression}`);
      return;
    }

    // Remove existing job if any
    this.unschedule(workflow.id);

    const job = cron.schedule(expression, async () => {
      console.log(`⏰ Cron trigger: ${workflow.name}`);
      try {
        await executor.execute(workflow, 'cron', {
          triggeredAt: new Date().toISOString(),
        });
      } catch (err) {
        console.error(`Cron execution failed for ${workflow.name}:`, err.message);
      }
    });

    this.jobs.set(workflow.id, job);
    console.log(`  📅 Scheduled: ${workflow.name} (${expression})`);
  }

  /**
   * Stop and remove a scheduled workflow
   */
  unschedule(workflowId) {
    const job = this.jobs.get(workflowId);
    if (job) {
      job.stop();
      this.jobs.delete(workflowId);
    }
  }

  getActiveJobs() {
    return Array.from(this.jobs.keys());
  }
}

export const scheduler = new WorkflowScheduler();
