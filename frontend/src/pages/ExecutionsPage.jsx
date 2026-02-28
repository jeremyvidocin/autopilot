import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';
import { executionApi } from '../api/execution.api';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Succès' },
  failed: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Échoué' },
  running: { icon: Loader2, color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'En cours' },
};

export default function ExecutionsPage() {
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExecutions();
  }, []);

  const loadExecutions = async () => {
    try {
      const { data } = await executionApi.getAll();
      setExecutions(data.executions);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-slate-800 rounded-lg h-16 animate-pulse border border-slate-700" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6 animate-in">
      <h1 className="text-2xl font-bold text-white mb-6">Exécutions</h1>

      {executions.length === 0 ? (
        <div className="text-center py-20">
          <Clock size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400">Aucune exécution</p>
          <p className="text-slate-500 text-sm mt-1">Lancez un workflow pour voir les résultats ici</p>
        </div>
      ) : (
        <div className="space-y-2">
          {executions.map((exec) => {
            const status = statusConfig[exec.status] || statusConfig.failed;
            const StatusIcon = status.icon;
            return (
              <Link
                key={exec.id}
                to={`/executions/${exec.id}`}
                className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700 hover:border-violet-500/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${status.bg}`}>
                    <StatusIcon
                      size={16}
                      className={`${status.color} ${exec.status === 'running' ? 'animate-spin' : ''}`}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white group-hover:text-violet-400 transition-colors">
                      {exec.workflow?.name || 'Workflow supprimé'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {exec.trigger_type} · {exec.id.slice(0, 8)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-medium ${status.color}`}>{status.label}</p>
                  <p className="text-xs text-slate-500">
                    {format(new Date(exec.started_at), 'dd MMM HH:mm:ss', { locale: fr })}
                  </p>
                  {exec.duration_ms != null && (
                    <p className="text-xs text-slate-600">{exec.duration_ms}ms</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
