import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState;
  declare props: { children: React.ReactNode };
  declare setState: (
    state:
      | ErrorBoundaryState
      | Partial<ErrorBoundaryState>
      | ((prevState: Readonly<ErrorBoundaryState>) => ErrorBoundaryState | Partial<ErrorBoundaryState> | null)
      | null
  ) => void;

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Ein unerwarteter Fehler ist aufgetreten.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && parsed.error && parsed.path) {
          friendlyDetail = `Cloud-Zugriff (${parsed.operationType} auf ${parsed.path}): ${parsed.error}`;
        }
      } catch {
        // Not JSON
      }

      return (
        <div className="min-h-screen bg-[#050507] text-white flex items-center justify-center p-6 font-sans">
          <div className="max-w-lg w-full bg-[#0b0e16] border border-red-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-2xl text-red-400">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-wider">
                  System-Hinweis
                </h2>
                <p className="text-xs text-white/50 font-mono">
                  inTACTICS Terminal Schutzschicht
                </p>
              </div>
            </div>

            <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-xs font-mono text-red-200/90 break-words leading-relaxed">
              {friendlyDetail}
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Weiter
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <RefreshCw size={14} />
                <span>Neu laden</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
