import { useCallback, useState, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import TriggerNode from './custom-nodes/TriggerNode';
import ActionNode from './custom-nodes/ActionNode';
import ConditionNode from './custom-nodes/ConditionNode';
import NodePanel from './NodePanel';
import NodeConfigModal from './NodeConfigModal';

const nodeTypes = {
  trigger_manual: TriggerNode,
  trigger_webhook: TriggerNode,
  trigger_cron: TriggerNode,
  http_request: ActionNode,
  transform: ActionNode,
  condition: ConditionNode,
  delay: ActionNode,
  log: ActionNode,
};

let nodeId = 100;
const getId = () => `node_${++nodeId}`;

const nodeLabels = {
  trigger_manual: 'Manual Trigger',
  trigger_webhook: 'Webhook',
  trigger_cron: 'Cron Schedule',
  http_request: 'HTTP Request',
  transform: 'Transform',
  condition: 'Condition',
  delay: 'Delay',
  log: 'Log',
};

export default function WorkflowEditor({ workflow, onSave }) {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(workflow?.nodes || []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflow?.edges || []);
  const [selectedNode, setSelectedNode] = useState(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          { ...params, animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
          eds
        )
      ),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { label: nodeLabels[type] || type, config: {} },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeDoubleClick = useCallback((_, node) => {
    setSelectedNode(node);
  }, []);

  const onNodeConfigSave = useCallback(
    (nId, newData) => {
      setNodes((nds) =>
        nds.map((n) => (n.id === nId ? { ...n, data: { ...n.data, ...newData } } : n))
      );
      setSelectedNode(null);
    },
    [setNodes]
  );

  const handleSave = useCallback(() => {
    onSave?.({ nodes, edges });
  }, [nodes, edges, onSave]);

  return (
    <div className="h-full flex">
      <NodePanel />
      <div className="flex-1" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          onNodeDoubleClick={onNodeDoubleClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-slate-950"
          defaultEdgeOptions={{
            animated: true,
            style: { stroke: '#8b5cf6', strokeWidth: 2 },
          }}
        >
          <Background color="#334155" gap={20} />
          <Controls className="!bg-slate-800 !border-slate-700 !shadow-lg [&>button]:!bg-slate-700 [&>button]:!border-slate-600 [&>button]:!text-slate-300 [&>button:hover]:!bg-slate-600" />
          <MiniMap
            className="!bg-slate-900 !border-slate-700"
            nodeColor="#8b5cf6"
            maskColor="rgba(0,0,0,0.7)"
          />
          <Panel position="top-right">
            <button
              onClick={handleSave}
              className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg transition-colors"
            >
              💾 Sauvegarder
            </button>
          </Panel>
        </ReactFlow>
      </div>
      {selectedNode && (
        <NodeConfigModal
          node={selectedNode}
          onSave={onNodeConfigSave}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </div>
  );
}
