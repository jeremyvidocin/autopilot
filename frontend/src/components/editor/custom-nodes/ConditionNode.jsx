import { Handle, Position } from '@xyflow/react';
import { GitBranch } from 'lucide-react';

export default function ConditionNode({ data }) {
  return (
    <div className="bg-slate-800 rounded-xl border-2 border-amber-500/50 shadow-lg shadow-amber-500/10 min-w-[180px]">
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-slate-400 !w-3 !h-3 !border-2 !border-slate-800"
      />
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-2 rounded-t-[10px] flex items-center gap-2">
        <GitBranch size={14} className="text-white" />
        <span className="text-xs font-bold text-white uppercase tracking-wider">Condition</span>
      </div>
      <div className="px-3 py-2">
        <p className="text-sm font-medium text-slate-200">{data.label}</p>
        {data.config?.field && (
          <p className="text-xs text-slate-400 mt-1">
            {data.config.field} {data.config.operator} {data.config.value}
          </p>
        )}
      </div>
      <div className="flex justify-between px-4 pb-2">
        <span className="text-[10px] text-emerald-400 font-mono">true</span>
        <span className="text-[10px] text-red-400 font-mono">false</span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="true"
        className="!bg-emerald-500 !w-3 !h-3 !border-2 !border-slate-800"
        style={{ left: '30%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
        className="!bg-red-500 !w-3 !h-3 !border-2 !border-slate-800"
        style={{ left: '70%' }}
      />
    </div>
  );
}
