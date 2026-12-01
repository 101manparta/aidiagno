import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { AvailabilityLabel } from '../components/common/AvailabilityLabel';
import { ProductIcon } from '../components/common/ProductIcon';
import { SafeImage } from '../components/common/SafeImage';
import { InteractiveLabDemo } from '../components/demo/InteractiveLabDemo';
import { PublicLayout } from '../components/layout/PublicLayout';
import { PricingFlipCard } from '../components/pricing/PricingFlipCard';
import { useSiteData } from '../context/SiteDataContext';

export function HomePage() {
  const { homepage, products, pricingPlans } = useSiteData();
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('monthly');
  const [backdropFailed, setBackdropFailed] = useState(false);

  const routeMap: Record<string, string> = {
    'smart-lis': '/solusi/smart-lis',
    'quality-intelligence': '/solusi/quality-intelligence',
    'laboratory-automation': '/solusi/otomasi-lab',
  };

  return (
    <PublicLayout>
      {/* 2. Hero Section */}
      <section className="relative overflow-hidden border-b border-white/60">
        {/* Translucent HD Laboratory Visual Backdrop blended with Glass UI cyan-mint gradient */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          {!backdropFailed && (
            <img
              src="/src/assets/images/hero_lab_backdrop_1795654387973.jpg"
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBackdropFailed(true)}
              className="w-full h-full object-cover object-center opacity-28 select-none"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-br from-[#DFF3FF]/82 via-white/55 to-[#E2FAF3]/78" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold tracking-wide text-[#0756B8]">
                Platform Sistem Informasi &amp; Kendali Mutu Laboratorium
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F2747] leading-[1.15] [text-wrap:balance]">
                {homepage.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-[#0F2747]/80 leading-relaxed max-w-xl">
                {homepage.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/kontak"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full glass-btn-primary whitespace-nowrap shrink-0"
                >
                  <span>{homepage.heroPrimaryCta || 'Minta Konsultasi'}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/demo"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-full glass-btn-secondary whitespace-nowrap shrink-0"
                >
                  <PlayCircle className="w-4 h-4 text-[#0756B8]" strokeWidth={1.75} />
                  <span>{homepage.heroSecondaryCta || 'Jelajahi Demo'}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-3xl p-2 glass-panel-vivid overflow-hidden">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <SafeImage
                    src={homepage.heroImageUrl}
                    alt="Lingkungan laboratorium klinik modern dengan sistem AI Diagno"
                    fallbackLabel="Fasilitas Laboratorium Klinik AI Diagno"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Laboratory Challenges */}
      <section className="py-16 lg:py-20 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2747]">
              Tantangan Operasional di Laboratorium Klinik
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              Ketelitian diagnostik bergantung pada keteraturan alur pra-analitik, kejelasan kendali mutu internal, serta kecepatan validasi hasil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homepage.challenges.map((item, idx) => (
              <div
                key={item.id}
                className="p-6 rounded-3xl glass-panel space-y-3.5"
              >
                <div className="w-10 h-10 rounded-2xl glass-icon-tile flex items-center justify-center text-xs font-mono font-bold text-[#0756B8] tabular-nums">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-[#0F2747]">{item.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI Diagno Solutions & 5. Product Showcase */}
      <section className="py-16 lg:py-20 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2747]">
                Solusi Terstruktur AI Diagno
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {homepage.solutionsIntro}
              </p>
            </div>
            <Link
              to="/solusi"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full glass-btn-secondary text-[#0756B8] whitespace-nowrap shrink-0"
            >
              <span>Lihat Semua Solusi</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {products.map((product) => {
              const targetHref = routeMap[product.slug] || `/solusi/${product.slug}`;
              return (
                <article
                  key={product.id}
                  className="glass-panel rounded-3xl overflow-hidden flex flex-col"
                >
                  <div className="p-2 pb-0">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/60 border border-white/80">
                      <SafeImage
                        src={product.imageUrl}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl glass-icon-tile text-[#0756B8] flex items-center justify-center shrink-0">
                          <ProductIcon iconKey={product.iconKey} className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#0F2747]">{product.name}</h3>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">{product.summary}</p>

                      <ul className="space-y-2.5 pt-3 border-t border-white/80">
                        {product.features.slice(0, 4).map((feat) => (
                          <li key={feat.id} className="flex items-start justify-between gap-3 text-xs">
                            <span className="font-medium text-[#0F2747]">{feat.title}</span>
                            <AvailabilityLabel availability={feat.availability} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        to={targetHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756B8] hover:text-[#0F2747]"
                      >
                        <span>Pelajari {product.name}</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Key Differentiators */}
      <section className="py-16 lg:py-20 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 glass-panel-vivid rounded-3xl p-7 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2747]">
                Prinsip Rekayasa &amp; Keunggulan Utama
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Dirancang dengan fokus pada kejelasan status kapabilitas, kepatuhan prosedur kendali mutu, serta kemudahan adopsi tim laboratorium.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {homepage.differentiators.map((diff) => (
                <div
                  key={diff.id}
                  className="p-6 rounded-3xl glass-panel space-y-2.5"
                >
                  <div className="flex items-center gap-2.5 text-[#16A085]">
                    <div className="w-8 h-8 rounded-xl glass-icon-tile flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#16A085]" strokeWidth={2} />
                    </div>
                    <h3 className="text-base font-bold text-[#0F2747]">{diff.title}</h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{diff.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interactive Product Demo */}
      {homepage.demoEnabled && (
        <section className="py-16 lg:py-20 border-b border-white/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2747]">
                  Simulasi Alur Kerja &amp; Quality Intelligence
                </h2>
                <p className="text-sm sm:text-base text-slate-700">
                  Uji langsung pendaftaran pasien, pelacakan barcode, validasi Delta Check, dan grafik Levey-Jennings menggunakan data fiktif terisolasi.
                </p>
              </div>
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0756B8] rounded-full glass-btn-secondary whitespace-nowrap shrink-0"
              >
                <span>Buka Demo Layar Penuh</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
            </div>

            <InteractiveLabDemo
              defaultTab={homepage.demoDefaultTab}
              bannerNote={homepage.demoBannerNote}
              compact
            />
          </div>
        </section>
      )}

      {/* 8. Pricing Plans */}
      <section className="py-16 lg:py-20 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2747]">
                Struktur Paket Layanan
              </h2>
              <p className="text-sm sm:text-base text-slate-700">
                Pilihan paket untuk skala klinik hingga rumah sakit. Mendukung langganan bulanan, tahunan, biaya implementasi awal, maupun penawaran kustom.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 glass-segmented rounded-full self-start">
              <button
                type="button"
                onClick={() => setBillingMode('monthly')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                  billingMode === 'monthly'
                    ? 'bg-white text-[#0F2747] shadow-sm'
                    : 'text-slate-700 hover:text-[#0F2747]'
                }`}
              >
                Bulanan
              </button>
              <button
                type="button"
                onClick={() => setBillingMode('annual')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                  billingMode === 'annual'
                    ? 'bg-white text-[#0F2747] shadow-sm'
                    : 'text-slate-700 hover:text-[#0F2747]'
                }`}
              >
                Tahunan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {pricingPlans.map((plan) => (
              <PricingFlipCard
                key={plan.id}
                plan={plan}
                billingMode={billingMode}
                headingTag="h3"
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/harga"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0756B8] rounded-full glass-btn-secondary"
            >
              <span>Lihat Matriks Perbandingan Paket Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Consultation CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel-navy rounded-3xl px-6 sm:px-12 py-12 sm:py-14 text-center text-white space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {homepage.ctaTitle}
            </h2>
            <p className="text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
              {homepage.ctaSubtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/kontak"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F2747] bg-white/95 rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <span>Minta Konsultasi Sekarang</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-white/15 border border-white/30 backdrop-blur-md rounded-full hover:bg-white/25 transition-colors"
              >
                <span>Coba Demo Produk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
