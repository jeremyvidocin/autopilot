import { Handle, Position } from '@xyflow/react';
import { Send, Code, Timer, FileText } from 'lucide-react';

const nodeConfig = {
  http_request: { icon: Send, color: 'border-blue-500/50', badge: 'bg-blue-500', label: 'HTTP' },
  transform: { icon: Code, color: 'border-emerald-500/50', badge: 'bg-emerald-500', label: 'Transform' },
  delay: { icon: Timer, color: 'border-amber-500/50', badge: 'bg-amber-500', label: 'Delay' },
  log: { icon: FileText, color: 'border-slate-500/50', badge: 'bg-slate-500', label: 'Log' },
};

export default function ActionNode({ data, type }) {
  const config = nodeConfig[type] || nodeConfig.log;
  const Icon = config.icon;

  return (
    <div className={`bg-slate-800 rounded-xl border-2 ${config.color} shadow-lg min-w-[180px]`}>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-slate-400 !w-3 !h-3 !border-2 !border-slate-800"
      />
      <div className="px-3 py-2 flex items-center gap-2 border-b border-slate-700">
        <div className={`${config.badge} p-1 rounded`}>
          <Icon size={12} className="text-white" />
        </div>
        <span className="text-xs font-semibold text-slate-400 uppercase">{config.label}</span>
      </div>
      <div className="px-3 py-2">
        <p className="text-sm font-medium text-slate-200">{data.label}</p>
        {type === 'http_request' && data.config?.url && (
          <p className="text-xs text-slate-400 mt-1 truncate max-w-[160px]">
            {data.config.method || 'GET'} {data.config.url}
          </p>
        )}
        {type === 'delay' && data.config?.seconds && (
          <p className="text-xs text-slate-400 mt-1">{data.config.seconds}s</p>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-slate-400 !w-3 !h-3 !border-2 !border-slate-800"
      />
    </div>
  );
}
