import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { GlassBackdrop } from './GlassBackdrop';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Terjadi kesalahan tampilan aplikasi.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative min-h-screen glass-canvas flex items-center justify-center p-6">
          <GlassBackdrop />
          <div className="relative z-10 max-w-lg w-full glass-panel-strong rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl glass-icon-tile text-[#0756B8] flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <h1 className="text-xl font-bold text-[#0F2747]">Terjadi Gangguan Sistem</h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aplikasi mengalami kesalahan tak terduga saat memuat halaman. Muat ulang halaman untuk melanjutkan.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold rounded-full glass-btn-primary"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
