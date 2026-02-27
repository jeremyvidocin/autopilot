import { v4 as uuidv4 } from 'uuid';
import { Execution, ExecutionLog } from '../models/index.js';
import { nodeHandlers } from './nodes/index.js';

class WorkflowExecutor {
  /**
   * Execute a workflow by traversing its node graph (BFS)
   * Handles conditions with branching (true/false handles)
   */
  async execute(workflow, triggerType = 'manual', inputData = {}) {
    const nodes = workflow.nodes || [];
    const edges = workflow.edges || [];

    // Create execution record
    const execution = await Execution.create({
      id: uuidv4(),
      workflow_id: workflow.id,
      status: 'running',
      trigger_type: triggerType,
      input_data: inputData,
      started_at: new Date(),
    });

    try {
      // Build adjacency list from edges
      const adjacency = {};
      edges.forEach((edge) => {
        if (!adjacency[edge.source]) adjacency[edge.source] = [];
        adjacency[edge.source].push({
          target: edge.target,
          sourceHandle: edge.sourceHandle || 'default',
        });
      });

      // Find trigger node (node with no incoming edges)
      const targetSet = new Set(edges.map((e) => e.target));
      const triggerNode = nodes.find((n) => !targetSet.has(n.id));

      if (!triggerNode) {
        throw new Error('No trigger node found in workflow');
      }

      // BFS traversal of the workflow graph
      const visited = new Set();
      const queue = [{ nodeId: triggerNode.id, data: inputData }];

      while (queue.length > 0) {
        const { nodeId, data } = queue.shift();
        if (visited.has(nodeId)) continue;
        visited.add(nodeId);

        const node = nodes.find((n) => n.id === nodeId);
        if (!node) continue;

        // Execute the node
        const result = await this.executeNode(execution.id, node, data);

        if (result.success) {
          const nextEdges = adjacency[nodeId] || [];

          if (node.type === 'condition') {
            // For condition nodes, follow the matching branch
            const handle = result.output?.result ? 'true' : 'false';
            const matchingEdge = nextEdges.find((e) => e.sourceHandle === handle);
            if (matchingEdge) {
              queue.push({ nodeId: matchingEdge.target, data: result.output });
            }
          } else {
            // For all other nodes, follow all outgoing edges
            nextEdges.forEach((edge) => {
              queue.push({ nodeId: edge.target, data: result.output });
            });
          }
        } else {
          // Node failed — mark execution as failed
          await execution.update({
            status: 'failed',
            finished_at: new Date(),
            duration_ms: Date.now() - execution.started_at.getTime(),
          });
          return execution;
        }
      }

      // All nodes executed successfully
      await execution.update({
        status: 'success',
        finished_at: new Date(),
        duration_ms: Date.now() - execution.started_at.getTime(),
      });

      return execution;
    } catch (error) {
      await execution.update({
        status: 'failed',
        finished_at: new Date(),
        duration_ms: Date.now() - execution.started_at.getTime(),
      });
      console.error(`Execution failed: ${error.message}`);
      return execution;
    }
  }

  /**
   * Execute a single node and log the result
   */
  async executeNode(executionId, node, inputData) {
    const log = await ExecutionLog.create({
      execution_id: executionId,
      node_id: node.id,
      node_type: node.type,
      node_label: node.data?.label || node.type,
      status: 'running',
      input_data: inputData,
      started_at: new Date(),
    });

    try {
      const handler = nodeHandlers[node.type];
      if (!handler) throw new Error(`Unknown node type: ${node.type}`);

      const result = await handler(node.data?.config || {}, inputData);

      await log.update({
        status: 'success',
        output_data: result,
        finished_at: new Date(),
        duration_ms: Date.now() - log.started_at.getTime(),
      });

      return { success: true, output: result };
    } catch (error) {
      await log.update({
        status: 'failed',
        error: error.message,
        finished_at: new Date(),
        duration_ms: Date.now() - log.started_at.getTime(),
      });

      return { success: false, error: error.message };
    }
  }
}

export const executor = new WorkflowExecutor();
