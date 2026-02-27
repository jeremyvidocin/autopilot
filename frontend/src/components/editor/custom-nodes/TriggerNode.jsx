import { Handle, Position } from '@xyflow/react';
import { Play, Globe, Clock } from 'lucide-react';

const icons = {
  trigger_manual: Play,
  trigger_webhook: Globe,
  trigger_cron: Clock,
};

export default function TriggerNode({ data, type }) {
  const Icon = icons[type] || Play;

  return (
    <div className="bg-slate-800 rounded-xl border-2 border-violet-500/50 shadow-lg shadow-violet-500/20 min-w-[180px]">
      <div className="bg-gradient-to-r from-violet-500 to-purple-600 px-3 py-2 rounded-t-[10px] flex items-center gap-2">
        <Icon size={14} className="text-white" />
        <span className="text-xs font-bold text-white uppercase tracking-wider">Trigger</span>
      </div>
      <div className="px-3 py-2">
        <p className="text-sm font-medium text-slate-200">{data.label}</p>
        {data.config?.webhookId && (
          <p className="text-xs text-slate-400 mt-1 font-mono">/{data.config.webhookId}</p>
        )}
        {data.config?.expression && (
          <p className="text-xs text-slate-400 mt-1 font-mono">{data.config.expression}</p>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-violet-500 !w-3 !h-3 !border-2 !border-slate-800"
      />
    </div>
  );
}
