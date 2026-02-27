import { useState } from 'react';
import { CheckCircle, XCircle, Loader2, SkipForward, ChevronDown, ChevronRight } from 'lucide-react';

const statusIcons = {
  success: { icon: CheckCircle, color: 'text-emerald-400', border: 'border-emerald-500' },
  failed: { icon: XCircle, color: 'text-red-400', border: 'border-red-500' },
  running: { icon: Loader2, color: 'text-blue-400', border: 'border-blue-500' },
  skipped: { icon: SkipForward, color: 'text-slate-400', border: 'border-slate-500' },
};

export default function ExecutionTimeline({ logs }) {
  return (
    <div className="space-y-0">
      {logs.map((log, index) => (
        <LogStep key={log.id} log={log} isLast={index === logs.length - 1} />
      ))}
    </div>
  );
}

function LogStep({ log, isLast }) {
  const [expanded, setExpanded] = useState(false);
  const status = statusIcons[log.status] || statusIcons.failed;
  const StatusIcon = status.icon;

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className={`p-1 rounded-full border-2 ${status.border} bg-slate-900`}>
          <StatusIcon
            size={14}
            className={`${status.color} ${log.status === 'running' ? 'animate-spin' : ''}`}
          />
        </div>
        {!isLast && <div className="w-0.5 flex-1 bg-slate-700 my-1" />}
      </div>
      <div className={`flex-1 ${!isLast ? 'pb-4' : ''}`}>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 w-full text-left"
        >
          {expanded ? (
            <ChevronDown size={14} className="text-slate-500" />
          ) : (
            <ChevronRight size={14} className="text-slate-500" />
          )}
          <span className="text-sm font-medium text-slate-200">{log.node_label}</span>
          <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded">
            {log.node_type}
          </span>
          {log.duration_ms != null && (
            <span className="text-xs text-slate-600">{log.duration_ms}ms</span>
          )}
        </button>
        {expanded && (
          <div className="mt-2 ml-5 space-y-2">
            {log.input_data && (
              <div>
                <p className="text-xs text-slate-500 mb-1">Input</p>
                <pre className="text-xs bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-300 overflow-x-auto max-h-32">
                  {JSON.stringify(log.input_data, null, 2)}
                </pre>
              </div>
            )}
            {log.output_data && (
              <div>
                <p className="text-xs text-slate-500 mb-1">Output</p>
                <pre className="text-xs bg-slate-900 border border-slate-700 rounded-lg p-3 text-emerald-300 overflow-x-auto max-h-32">
                  {JSON.stringify(log.output_data, null, 2)}
                </pre>
              </div>
            )}
            {log.error && (
              <div>
                <p className="text-xs text-slate-500 mb-1">Error</p>
                <pre className="text-xs bg-red-900/20 border border-red-800/50 rounded-lg p-3 text-red-300">
                  {log.error}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
