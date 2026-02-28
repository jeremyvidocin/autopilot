import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Play, Pause, Trash2, Zap, Globe, Clock } from 'lucide-react';
import { workflowApi } from '../api/workflow.api';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

const triggerIcons = { manual: Zap, webhook: Globe, cron: Clock };

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadWorkflows();
  }, []);

  const loadWorkflows = async () => {
    try {
      const { data } = await workflowApi.getAll();
      setWorkflows(data.workflows);
    } catch {
      toast.error('Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      await workflowApi.update(id, { status: newStatus });
      setWorkflows((wfs) => wfs.map((w) => (w.id === id ? { ...w, status: newStatus } : w)));
      toast.success(newStatus === 'active' ? 'Workflow activÃ©' : 'Workflow dÃ©sactivÃ©');
    } catch {
      toast.error('Erreur');
    }
  };

  const deleteWorkflow = async (id) => {
    if (!confirm('Supprimer ce workflow ?')) return;
    try {
      await workflowApi.delete(id);
      setWorkflows((wfs) => wfs.filter((w) => w.id !== id));
      toast.success('Workflow supprimÃ©');
    } catch {
      toast.error('Erreur');
    }
  };

  const executeWorkflow = async (id) => {
    try {
      const { data } = await workflowApi.execute(id);
      toast.success('ExÃ©cution lancÃ©e !');
      navigate(`/executions/${data.execution.id}`);
    } catch {
      toast.error("Erreur d'exÃ©cution");
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-800 rounded-xl h-48 animate-pulse border border-slate-700" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Workflows</h1>
          <p className="text-slate-400 text-sm mt-1">{workflows.length} workflow(s)</p>
        </div>
        <button
          onClick={() => navigate('/workflows/new')}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-violet-600/25"
        >
          <Plus size={18} /> Nouveau
        </button>
      </div>

      {workflows.length === 0 ? (
        <div className="text-center py-20">
          <Zap size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">Aucun workflow</p>
          <p className="text-slate-500 text-sm mt-1">CrÃ©ez votre premier workflow d'automatisation</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflows.map((wf) => {
            const TriggerIcon = triggerIcons[wf.trigger_type] || Zap;
            return (
              <div
                key={wf.id}
                className="bg-slate-800 rounded-xl border border-slate-700 hover:border-violet-500/50 transition-all hover:shadow-lg hover:shadow-violet-500/5 group"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-2 rounded-lg ${
                          wf.status === 'active'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'bg-slate-700 text-slate-400'
                        }`}
                      >
                        <TriggerIcon size={18} />
                      </div>
                      <div>
                        <Link
                          to={`/workflows/${wf.id}`}
                          className="font-semibold text-white hover:text-violet-400 transition-colors"
                        >
                          {wf.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className={`inline-block w-2 h-2 rounded-full ${
                              wf.status === 'active' ? 'bg-emerald-400' : 'bg-slate-500'
                            }`}
                          />
                          <span className="text-xs text-slate-500">
                            {wf.status === 'active' ? 'Actif' : 'Inactif'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {wf.description && (
                    <p className="text-sm text-slate-400 mt-3 line-clamp-2">{wf.description}</p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                      {wf.trigger_type}
                    </span>
                    <span className="text-xs text-slate-500">{(wf.nodes || []).length} nÅ“uds</span>
                  </div>
                </div>
                <div className="border-t border-slate-700 px-4 py-3 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {formatDistanceToNow(new Date(wf.updatedAt), { addSuffix: true, locale: fr })}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => executeWorkflow(wf.id)}
                      className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10 rounded transition-colors"
                      title="ExÃ©cuter"
                    >
                      <Play size={14} />
                    </button>
                    <button
                      onClick={() => toggleStatus(wf.id, wf.status)}
                      className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-400/10 rounded transition-colors"
                      title={wf.status === 'active' ? 'DÃ©sactiver' : 'Activer'}
                    >
                      {wf.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                    <button
                      onClick={() => deleteWorkflow(wf.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

