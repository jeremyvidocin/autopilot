import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { executionApi } from '../api/execution.api';
import ExecutionTimeline from '../components/execution/ExecutionTimeline';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function ExecutionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [execution, setExecution] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExecution();
  }, [id]);

  const loadExecution = async () => {
    try {
      const { data } = await executionApi.getById(id);
      setExecution(data.execution);
      setLogs(data.logs || []);
    } catch {
      navigate('/executions');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="animate-spin text-violet-500" />
      </div>
    );
  }

  if (!execution) return null;

  const statusMap = {
    success: { icon: CheckCircle, color: 'text-emerald-400', label: 'Succès' },
    failed: { icon: XCircle, color: 'text-red-400', label: 'Échoué' },
    running: { icon: Loader2, color: 'text-blue-400', label: 'En cours' },
  };

  const status = statusMap[execution.status] || statusMap.failed;
  const StatusIcon = status.icon;

  return (
    <div className="p-6 max-w-4xl mx-auto animate-in">
      <button
        onClick={() => navigate('/executions')}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Retour aux exécutions
      </button>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">
              {execution.workflow?.name || 'Exécution'}
            </h1>
            <p className="text-sm text-slate-400 mt-1 font-mono">{execution.id}</p>
          </div>
          <div className={`flex items-center gap-2 ${status.color}`}>
            <StatusIcon
              size={20}
              className={execution.status === 'running' ? 'animate-spin' : ''}
            />
            <span className="font-semibold">{status.label}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-700">
          <div>
            <p className="text-xs text-slate-500">Trigger</p>
            <p className="text-sm text-slate-300 font-medium">{execution.trigger_type}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Début</p>
            <p className="text-sm text-slate-300">
              {format(new Date(execution.started_at), 'dd MMM yyyy HH:mm:ss', { locale: fr })}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Durée</p>
            <p className="text-sm text-slate-300">
              {execution.duration_ms != null ? `${execution.duration_ms}ms` : '—'}
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Étapes d'exécution</h2>
      <ExecutionTimeline logs={logs} />
    </div>
  );
}
