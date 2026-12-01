import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, ShieldCheck, TestTubes, Workflow } from 'lucide-react';
import { SafeImage } from '../components/common/SafeImage';
import { PublicLayout } from '../components/layout/PublicLayout';
import { useSiteData } from '../context/SiteDataContext';

export function AboutPage() {
  const { homepage } = useSiteData();

  return (
    <PublicLayout>
      <section className="border-b border-white/60 bg-white/30 backdrop-blur-md py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 space-y-4">
            <div className="text-xs font-semibold text-[#0756B8]">Tentang AI Diagno</div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2747]">
              Membangun Fondasi Teknologi Laboratorium Klinik yang Akurat dan Akuntabel
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">
              AI Diagno berfokus pada pengembangan Sistem Informasi Laboratorium (LIS), perangkat kendali mutu statistik, dan otomasi alur kerja untuk membantu fasilitas layanan kesehatan menjaga konsistensi hasil diagnostik.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-3xl p-2 glass-panel-vivid overflow-hidden">
              <div className="w-full h-full rounded-2xl overflow-hidden">
                <SafeImage
                  src={homepage.heroImageUrl}
                  alt="Fasilitas Laboratorium Klinik AI Diagno"
                  fallbackLabel="AI Diagno Healthcare Technology"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl glass-panel space-y-3">
            <h2 className="text-xl font-bold text-[#0F2747]">Misi Kami</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {homepage.aboutMission}
            </p>
          </div>
          <div className="p-8 rounded-3xl glass-panel-vivid space-y-3">
            <h2 className="text-xl font-bold text-[#0F2747]">Visi Kami</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {homepage.aboutVision}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[#0F2747]">Fokus Pengembangan Teknologi</h2>
            <p className="text-sm sm:text-base text-slate-700">
              Setiap kapabilitas dikembangkan berdasarkan alur kerja nyata analis teknologi laboratorium medik dan dokter spesialis patologi klinik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl glass-panel space-y-3">
              <div className="w-11 h-11 rounded-2xl glass-icon-tile flex items-center justify-center">
                <TestTubes className="w-5 h-5 text-[#0756B8]" strokeWidth={1.75} />
              </div>
              <h3 className="text-base font-bold text-[#0F2747]">Smart LIS</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Ketertiban pencatatan pasien, order pemeriksaan, pelacakan barcode, dan laporan hasil.
              </p>
            </div>
            <div className="p-6 rounded-3xl glass-panel space-y-3">
              <div className="w-11 h-11 rounded-2xl glass-icon-tile flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#16A085]" strokeWidth={1.75} />
              </div>
              <h3 className="text-base font-bold text-[#0F2747]">Quality Intelligence</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Grafik Levey-Jennings, aturan Westgard terkonfigurasi, dan Delta Check untuk kendali mutu.
              </p>
            </div>
            <div className="p-6 rounded-3xl glass-panel space-y-3">
              <div className="w-11 h-11 rounded-2xl glass-icon-tile flex items-center justify-center">
                <Workflow className="w-5 h-5 text-[#0756B8]" strokeWidth={1.75} />
              </div>
              <h3 className="text-base font-bold text-[#0F2747]">Otomasi Alur Kerja</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Notifikasi nilai kritis, analitik waktu tunggu (TAT), dan integrasi alat laboratorium.
              </p>
            </div>
            <div className="p-6 rounded-3xl glass-panel space-y-3">
              <div className="w-11 h-11 rounded-2xl glass-icon-tile flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-[#0F2747]" strokeWidth={1.75} />
              </div>
              <h3 className="text-base font-bold text-[#0F2747]">Validasi Ketat</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Fitur kecerdasan analitik lanjutan hanya dirilis publik setelah proses validasi teknis selesai.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/kontak"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full glass-btn-primary"
            >
              <span>Diskusi dengan Tim Kami</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
