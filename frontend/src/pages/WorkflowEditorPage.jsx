import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ReactFlowProvider } from '@xyflow/react';
import WorkflowEditor from '../components/editor/WorkflowEditor';
import { workflowApi } from '../api/workflow.api';
import toast from 'react-hot-toast';
import { ArrowLeft, Play, Settings } from 'lucide-react';

export default function WorkflowEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(!!id && id !== 'new');
  const [name, setName] = useState('Nouveau workflow');
  const [description, setDescription] = useState('');
  const [triggerType, setTriggerType] = useState('manual');
  const [showSettings, setShowSettings] = useState(!id || id === 'new');

  useEffect(() => {
    if (id && id !== 'new') {
      loadWorkflow();
    } else {
      setWorkflow({ nodes: [], edges: [] });
      setLoading(false);
    }
  }, [id]);

  const loadWorkflow = async () => {
    try {
      const { data } = await workflowApi.getById(id);
      setWorkflow(data.workflow);
      setName(data.workflow.name);
      setDescription(data.workflow.description || '');
      setTriggerType(data.workflow.trigger_type);
    } catch {
      toast.error('Workflow introuvable');
      navigate('/workflows');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async ({ nodes, edges }) => {
    try {
      const payload = {
        name,
        description,
        trigger_type: triggerType,
        nodes,
        edges,
        status: 'active',
      };

      if (id && id !== 'new') {
        await workflowApi.update(id, payload);
        toast.success('Workflow sauvegardé');
      } else {
        const { data } = await workflowApi.create(payload);
        toast.success('Workflow créé');
        navigate(`/workflows/${data.workflow.id}`, { replace: true });
      }
    } catch {
      toast.error('Erreur de sauvegarde');
    }
  };

  const handleExecute = async () => {
    if (!id || id === 'new') return toast.error("Sauvegardez d'abord");
    try {
      const { data } = await workflowApi.execute(id);
      toast.success('Exécution lancée !');
      navigate(`/executions/${data.execution.id}`);
    } catch {
      toast.error("Erreur d'exécution");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-slate-400">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="bg-slate-900 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/workflows')}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          {showSettings ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-1.5 text-white text-sm font-medium w-64"
              placeholder="Nom du workflow"
            />
          ) : (
            <h2 className="text-white font-semibold">{name}</h2>
          )}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-1.5 rounded transition-colors ${
              showSettings
                ? 'text-violet-400 bg-violet-400/10'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Settings size={16} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExecute}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Play size={14} /> Exécuter
          </button>
        </div>
      </div>

      {/* Settings panel */}
      {showSettings && (
        <div className="bg-slate-900/50 border-b border-slate-700 px-4 py-3 flex items-center gap-4">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-1.5 text-slate-300 text-sm flex-1"
            placeholder="Description (optionnel)"
          />
          <select
            value={triggerType}
            onChange={(e) => setTriggerType(e.target.value)}
            className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-1.5 text-slate-300 text-sm"
          >
            <option value="manual">Manuel</option>
            <option value="webhook">Webhook</option>
            <option value="cron">Cron</option>
          </select>
        </div>
      )}

      {/* Editor */}
      <div className="flex-1">
        <ReactFlowProvider>
          <WorkflowEditor workflow={workflow} onSave={handleSave} />
        </ReactFlowProvider>
      </div>
    </div>
  );
}
