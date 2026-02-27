import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function NodeConfigModal({ node, onSave, onClose }) {
  const [label, setLabel] = useState(node.data.label || '');
  const [config, setConfig] = useState(node.data.config || {});

  useEffect(() => {
    setLabel(node.data.label || '');
    setConfig(node.data.config || {});
  }, [node]);

  const handleSave = () => onSave(node.id, { label, config });
  const updateConfig = (key, value) => setConfig((prev) => ({ ...prev, [key]: value }));

  const inputClass =
    'w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-violet-500';

  const renderConfigFields = () => {
    switch (node.type) {
      case 'trigger_webhook':
        return (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Webhook ID</label>
            <input
              type="text"
              value={config.webhookId || ''}
              onChange={(e) => updateConfig('webhookId', e.target.value)}
              className={inputClass}
              placeholder="my-webhook-id"
            />
            <p className="text-xs text-slate-500 mt-1">
              URL: POST /api/webhooks/{config.webhookId || '...'}
            </p>
          </div>
        );

      case 'trigger_cron':
        return (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Expression Cron</label>
            <input
              type="text"
              value={config.expression || ''}
              onChange={(e) => updateConfig('expression', e.target.value)}
              className={`${inputClass} font-mono`}
              placeholder="*/5 * * * *"
            />
            <p className="text-xs text-slate-500 mt-1">
              Exemples: */5 * * * * (5 min), 0 * * * * (1h)
            </p>
          </div>
        );

      case 'http_request':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Méthode</label>
              <select
                value={config.method || 'GET'}
                onChange={(e) => updateConfig('method', e.target.value)}
                className={inputClass}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">URL</label>
              <input
                type="text"
                value={config.url || ''}
                onChange={(e) => updateConfig('url', e.target.value)}
                className={inputClass}
                placeholder="https://api.example.com/data"
              />
            </div>
          </>
        );

      case 'transform':
        return (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Expression JS</label>
            <textarea
              value={config.expression || ''}
              onChange={(e) => updateConfig('expression', e.target.value)}
              className={`${inputClass} font-mono h-24`}
              placeholder="{ result: data.value * 2 }"
            />
            <p className="text-xs text-slate-500 mt-1">
              Variable "data" contient les données d'entrée
            </p>
          </div>
        );

      case 'condition':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Champ</label>
              <input
                type="text"
                value={config.field || ''}
                onChange={(e) => updateConfig('field', e.target.value)}
                className={inputClass}
                placeholder="status"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Opérateur</label>
              <select
                value={config.operator || 'equals'}
                onChange={(e) => updateConfig('operator', e.target.value)}
                className={inputClass}
              >
                <option value="equals">Égal à</option>
                <option value="not_equals">Différent de</option>
                <option value="contains">Contient</option>
                <option value="greater_than">Supérieur à</option>
                <option value="less_than">Inférieur à</option>
                <option value="exists">Existe</option>
                <option value="is_empty">Est vide</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Valeur</label>
              <input
                type="text"
                value={config.value || ''}
                onChange={(e) => updateConfig('value', e.target.value)}
                className={inputClass}
                placeholder="200"
              />
            </div>
          </>
        );

      case 'delay':
        return (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Délai (secondes)
            </label>
            <input
              type="number"
              value={config.seconds || 1}
              onChange={(e) => updateConfig('seconds', Number(e.target.value))}
              className={inputClass}
              min="1"
              max="30"
            />
          </div>
        );

      case 'log':
        return (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Message</label>
            <textarea
              value={config.message || ''}
              onChange={(e) => updateConfig('message', e.target.value)}
              className={`${inputClass} h-20`}
              placeholder={'Données reçues: {{data}}'}
            />
            <p className="text-xs text-slate-500 mt-1">
              {'Utilisez {{champ}} pour les variables'}
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-[420px] max-h-[80vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200">Configuration</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X size={20} />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Nom du nœud</label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className={inputClass}
            />
          </div>
          {renderConfigFields()}
        </div>
        <div className="flex justify-end gap-2 p-4 border-t border-slate-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-medium transition-colors"
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
