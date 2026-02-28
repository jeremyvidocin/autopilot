import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  Workflow,
  Play,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  Plus,
  Activity,
  Globe,
} from 'lucide-react';
import { workflowApi } from '../api/workflow.api';
import { executionApi } from '../api/execution.api';
import { useAuth } from '../hooks/useAuth';
import { formatDistanceToNow, format } from 'date-fns';
import { fr } from 'date-fns/locale';

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  failed: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
  running: { icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [workflows, setWorkflows] = useState([]);
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([workflowApi.getAll(), executionApi.getAll()])
      .then(([wfRes, execRes]) => {
        setWorkflows(wfRes.data.workflows || []);
        setExecutions(execRes.data.executions || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const activeWorkflows = workflows.filter((w) => w.status === 'active').length;
  const successExecs = executions.filter((e) => e.status === 'success').length;
  const failedExecs = executions.filter((e) => e.status === 'failed').length;
  const successRate =
    executions.length > 0 ? Math.round((successExecs / executions.length) * 100) : 0;
  const recentExecs = executions.slice(0, 5);

  const stats = [
    {
      label: 'Workflows',
      value: workflows.length,
      sub: `${activeWorkflows} actif${activeWorkflows > 1 ? 's' : ''}`,
      icon: Workflow,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20',
    },
    {
      label: 'Exécutions',
      value: executions.length,
      sub: 'total',
      icon: Play,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
    },
    {
      label: 'Taux de succès',
      value: `${successRate}%`,
      sub: `${successExecs} réussie${successExecs > 1 ? 's' : ''}`,
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
    {
      label: 'Erreurs',
      value: failedExecs,
      sub: 'échouée(s)',
      icon: XCircle,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
    },
  ];

  if (loading) {
    return (
      <div className="p-6 space-y-6 animate-in">
        <div className="h-20 bg-slate-800 rounded-xl animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-slate-800 rounded-xl animate-pulse border border-slate-700" />
          ))}
        </div>
        <div className="h-64 bg-slate-800 rounded-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 animate-in">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-violet-600/20 to-purple-600/10 rounded-xl border border-violet-500/20 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Bonjour, {user?.first_name} 👋
            </h1>
            <p className="text-slate-400 mt-1">
              Voici un aperçu de vos automatisations
            </p>
          </div>
          <button
            onClick={() => navigate('/workflows/new')}
            className="hidden sm:flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-violet-600/25"
          >
            <Plus size={18} /> Nouveau workflow
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`bg-slate-800/50 rounded-xl border ${stat.border} p-4 hover:bg-slate-800 transition-colors`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon size={16} className={stat.color} />
                </div>
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent executions */}
        <div className="lg:col-span-2 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Activity size={18} className="text-violet-400" />
              Activité récente
            </h2>
            <Link
              to="/executions"
              className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
            >
              Tout voir <ArrowRight size={12} />
            </Link>
          </div>
          {recentExecs.length === 0 ? (
            <div className="p-10 text-center">
              <Clock size={32} className="text-slate-600 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Aucune exécution récente</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-700/50">
              {recentExecs.map((exec) => {
                const st = statusConfig[exec.status] || statusConfig.failed;
                const StIcon = st.icon;
                return (
                  <Link
                    key={exec.id}
                    to={`/executions/${exec.id}`}
                    className="flex items-center justify-between px-5 py-3 hover:bg-slate-700/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-lg ${st.bg}`}>
                        <StIcon size={14} className={st.color} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          {exec.workflow?.name || 'Workflow'}
                        </p>
                        <p className="text-xs text-slate-500">
                          {exec.trigger_type} · {exec.duration_ms ?? '—'}ms
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">
                      {formatDistanceToNow(new Date(exec.started_at), {
                        addSuffix: true,
                        locale: fr,
                      })}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick actions + workflow list */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Actions rapides
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate('/workflows/new')}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-700/50 hover:bg-violet-600/10 hover:border-violet-500/30 border border-transparent transition-all text-left"
              >
                <Plus size={16} className="text-violet-400" />
                <span className="text-sm text-slate-300">Créer un workflow</span>
              </button>
              <Link
                to="/executions"
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-700/50 hover:bg-blue-600/10 hover:border-blue-500/30 border border-transparent transition-all"
              >
                <Activity size={16} className="text-blue-400" />
                <span className="text-sm text-slate-300">Voir les exécutions</span>
              </Link>
            </div>
          </div>

          {/* Active workflows */}
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-5">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Workflows actifs
            </h3>
            {workflows.filter((w) => w.status === 'active').length === 0 ? (
              <p className="text-sm text-slate-500">Aucun workflow actif</p>
            ) : (
              <div className="space-y-2">
                {workflows
                  .filter((w) => w.status === 'active')
                  .slice(0, 4)
                  .map((wf) => (
                    <Link
                      key={wf.id}
                      to={`/workflows/${wf.id}`}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700/50 transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="text-sm text-slate-300 truncate">{wf.name}</span>
                      <span className="text-xs text-slate-600 ml-auto">
                        {wf.trigger_type === 'webhook' ? (
                          <Globe size={12} />
                        ) : wf.trigger_type === 'cron' ? (
                          <Clock size={12} />
                        ) : (
                          <Zap size={12} />
                        )}
                      </span>
                    </Link>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
