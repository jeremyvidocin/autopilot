import { Link } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="text-center animate-in">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800 border border-slate-700 mb-6">
          <Zap size={36} className="text-slate-600" />
        </div>
        <h1 className="text-6xl font-bold text-slate-700 mb-2">404</h1>
        <p className="text-xl text-slate-400 mb-1">Page introuvable</p>
        <p className="text-sm text-slate-500 mb-8">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
        >
          <ArrowLeft size={16} /> Retour au dashboard
        </Link>
      </div>
    </div>
  );
}
