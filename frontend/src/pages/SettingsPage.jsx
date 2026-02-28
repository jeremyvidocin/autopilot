import { useAuth } from '../hooks/useAuth';
import { Zap, User, Info, Keyboard, ExternalLink } from 'lucide-react';

const shortcuts = [
  { keys: ['D'], desc: 'Dashboard' },
  { keys: ['W'], desc: 'Workflows' },
  { keys: ['E'], desc: 'Exécutions' },
  { keys: ['N'], desc: 'Nouveau workflow' },
];

const techStack = [
  'React 18 + Vite',
  'Tailwind CSS',
  'React Flow (@xyflow/react)',
  'Node.js + Express',
  'Sequelize + PostgreSQL',
  'JWT Authentication',
  'Docker Compose',
];

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6 animate-in">
      <h1 className="text-2xl font-bold text-white">Paramètres</h1>

      {/* Profile */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-700 flex items-center gap-2">
          <User size={16} className="text-violet-400" />
          <h2 className="text-lg font-semibold text-white">Profil</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
              {user?.first_name?.[0]}
              {user?.last_name?.[0]}
            </div>
            <div>
              <p className="text-lg font-semibold text-white">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-sm text-slate-400">{user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Prénom</label>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300">
                {user?.first_name}
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Nom</label>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300">
                {user?.last_name}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard shortcuts */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-700 flex items-center gap-2">
          <Keyboard size={16} className="text-violet-400" />
          <h2 className="text-lg font-semibold text-white">Raccourcis clavier</h2>
        </div>
        <div className="p-5">
          <div className="space-y-2">
            {shortcuts.map((s) => (
              <div key={s.desc} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-slate-300">{s.desc}</span>
                <div className="flex gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className="bg-slate-700 border border-slate-600 rounded px-2 py-0.5 text-xs font-mono text-slate-300"
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-700 flex items-center gap-2">
          <Info size={16} className="text-violet-400" />
          <h2 className="text-lg font-semibold text-white">À propos</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-violet-600 p-2 rounded-lg">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold">AutoPilot</p>
              <p className="text-xs text-slate-500">v1.0.0 — Visual Workflow Automation Engine</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Stack technique</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-slate-700/50 border border-slate-600 rounded-full px-3 py-1 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-700">
            <p className="text-sm text-slate-400">
              Développé par{' '}
              <span className="text-violet-400 font-medium">Jérémy Vidocin</span>
            </p>
            <a
              href="http://localhost:5001/api/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-violet-400 mt-1 transition-colors"
            >
              <ExternalLink size={12} /> Documentation API (Swagger)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
