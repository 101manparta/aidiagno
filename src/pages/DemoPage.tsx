import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { InteractiveLabDemo } from '../components/demo/InteractiveLabDemo';
import { PublicLayout } from '../components/layout/PublicLayout';
import { useSiteData } from '../context/SiteDataContext';

export function DemoPage() {
  const { homepage } = useSiteData();

  return (
    <PublicLayout>
      <section className="border-b border-white/60 bg-white/30 backdrop-blur-md py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-semibold text-[#0756B8]">Eksplorasi Produk</div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2747]">
              Demo Interaktif Smart LIS &amp; Quality Intelligence
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Simulasi langsung alur kerja laboratorium klinik mulai dari registrasi pasien hingga evaluasi aturan Westgard pada grafik Levey-Jennings.
            </p>
          </div>

          <Link
            to="/kontak"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full glass-btn-primary whitespace-nowrap shrink-0"
          >
            <span>Jadwalkan Demo Terpandu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {homepage.demoEnabled ? (
            <InteractiveLabDemo
              defaultTab={homepage.demoDefaultTab}
              bannerNote={homepage.demoBannerNote}
            />
          ) : (
            <div className="glass-panel rounded-3xl p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl glass-icon-tile flex items-center justify-center mx-auto">
                <ShieldAlert className="w-6 h-6 text-[#0756B8]" strokeWidth={1.75} />
              </div>
              <h2 className="text-xl font-bold text-[#0F2747]">
                Demo Publik Sedang Dinonaktifkan Sementara
              </h2>
              <p className="text-sm text-slate-700 max-w-md mx-auto">
                Anda tetap dapat meminta sesi demo langsung bersama tim teknis kami melalui halaman konsultasi.
              </p>
              <Link
                to="/kontak"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full glass-btn-primary"
              >
                <span>Minta Sesi Demo</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
