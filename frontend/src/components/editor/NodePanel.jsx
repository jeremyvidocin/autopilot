import { Play, Globe, Clock, Send, Code, GitBranch, Timer, FileText } from 'lucide-react';

const nodeCategories = [
  {
    label: 'Triggers',
    nodes: [
      { type: 'trigger_manual', label: 'Manuel', icon: Play, color: 'bg-violet-500' },
      { type: 'trigger_webhook', label: 'Webhook', icon: Globe, color: 'bg-violet-500' },
      { type: 'trigger_cron', label: 'Cron', icon: Clock, color: 'bg-violet-500' },
    ],
  },
  {
    label: 'Actions',
    nodes: [
      { type: 'http_request', label: 'HTTP Request', icon: Send, color: 'bg-blue-500' },
      { type: 'transform', label: 'Transform', icon: Code, color: 'bg-emerald-500' },
      { type: 'condition', label: 'Condition', icon: GitBranch, color: 'bg-amber-500' },
      { type: 'delay', label: 'Delay', icon: Timer, color: 'bg-amber-500' },
      { type: 'log', label: 'Log', icon: FileText, color: 'bg-slate-500' },
    ],
  },
];

export default function NodePanel() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-56 bg-slate-900 border-r border-slate-700 p-4 overflow-y-auto">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Nodes</h3>
      {nodeCategories.map((category) => (
        <div key={category.label} className="mb-6">
          <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">{category.label}</h4>
          <div className="space-y-2">
            {category.nodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type)}
                  className="flex items-center gap-2 p-2 rounded-lg bg-slate-800 border border-slate-700 cursor-grab hover:border-violet-500/50 transition-colors active:cursor-grabbing"
                >
                  <div className={`${node.color} p-1.5 rounded`}>
                    <Icon size={12} className="text-white" />
                  </div>
                  <span className="text-sm text-slate-300">{node.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
