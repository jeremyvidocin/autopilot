import { Component } from 'react';
import { Zap, RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-red-500/10 border border-red-500/20 mb-6">
              <Zap size={28} className="text-red-400" />
            </div>
            <h1 className="text-xl font-bold text-white mb-2">Oops, une erreur est survenue</h1>
            <p className="text-sm text-slate-400 mb-6">
              L'application a rencontré un problème inattendu.
            </p>
            {this.state.error && (
              <pre className="text-xs text-red-300 bg-red-900/20 border border-red-800/30 rounded-lg p-3 mb-6 text-left overflow-auto max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
            >
              <RefreshCw size={16} /> Recharger
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
