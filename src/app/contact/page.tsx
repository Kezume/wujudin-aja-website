import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";
import Link from "next/link";

export const metadata = {
  title: "Hubungi Kami - Wujudin Digital Product Studio",
};

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-[32px] max-w-[1280px] mx-auto overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[80px] -z-10 -top-20 -right-20 bg-[radial-gradient(circle,rgba(191,119,255,0.15)_0%,rgba(191,119,255,0)_70%)]"></div>
        <ScrollReveal className="max-w-4xl">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-4 block">
            Kontak Kami
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl text-on-surface mb-6">
            <TextReveal delay={100}>Mari Diskusikan Ide Besar Anda.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Kami membantu mengubah visi strategis menjadi produk digital yang
            transformatif. Tim kami siap mendengar tantangan Anda.
          </p>
        </ScrollReveal>
      </header>

      {/* Main Contact Grid */}
      <main className="px-[32px] max-w-[1280px] mx-auto pb-section-padding-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info & Map */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <ScrollReveal delay={100} className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary">chat_bubble</span>
                </div>
                <div>
                  <h3 className="font-display-xl text-body-lg font-bold mb-1">WhatsApp</h3>
                  <p className="font-body-md text-on-surface-variant">+62 812 3456 7890</p>
                  <a
                    className="text-primary font-bold text-body-md inline-flex items-center gap-2 mt-2 hover:underline"
                    href="#"
                  >
                    Kirim pesan <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </a>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200} className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary">alternate_email</span>
                </div>
                <div>
                  <h3 className="font-display-xl text-body-lg font-bold mb-1">Email</h3>
                  <p className="font-body-md text-on-surface-variant">halo@wujudin.id</p>
                  <p className="text-on-surface-variant opacity-60">Respon dalam 24 jam</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300} className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                </div>
                <div>
                  <h3 className="font-display-xl text-body-lg font-bold mb-1">Kantor Pusat</h3>
                  <p className="font-body-md text-on-surface-variant">
                    Sudirman Central Business District (SCBD), Jakarta Selatan
                  </p>
                </div>
              </ScrollReveal>
            </div>
            {/* Map Section */}
            <ScrollReveal delay={400} className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-sm border border-glass-border">
              <div className="absolute inset-0 bg-secondary-container animate-pulse"></div>
              <img
                className="absolute inset-0 w-full h-full object-cover"
                alt="SCBD map"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd2BtTh36_sYgdmJEueLhGjszIu19BSMHhZxzQgaPsWPev39iDGU8rI5I08PRSsWy2DZGmHlm4zJl1RGpyshz8EJl71eYnKTBKPUwpbB_y0B8sCpG2HBPpjOEs-KQZd-c3x_OrSKHsbjLg0GvFKKpyjG5u-xR1TaOXqy2SGb23SoYGrNdAfo8yFfZY3KWwdAsoqSJ_It3rHrByvXZGHhY7IrGdU94JPZoYr9FFytg1c0bm04CWDcRm=w2048"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-card rounded-md flex items-center justify-between">
                <div>
                  <p className="text-label-caps font-label-caps text-on-surface-variant">LOKASI KAMI</p>
                  <p className="font-body-md font-bold">Wujudin Studio, SCBD Jakarta</p>
                </div>
                <span className="material-symbols-outlined text-primary">explore</span>
              </div>
            </ScrollReveal>
          </div>
          {/* Right: Elegant Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={100} className="bg-surface p-8 md:p-12 rounded-lg border border-glass-border shadow-sm">
              <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg mb-8">Kirim Pesan</h2>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block group-focus-within:text-primary transition-colors">
                      NAMA LENGKAP
                    </label>
                    <input
                      className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors py-3 font-body-md placeholder:opacity-30"
                      placeholder="Masukkan nama anda"
                      type="text"
                    />
                  </div>
                  <div className="relative group">
                    <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block group-focus-within:text-primary transition-colors">
                      EMAIL PROFESIONAL
                    </label>
                    <input
                      className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors py-3 font-body-md placeholder:opacity-30"
                      placeholder="nama@perusahaan.com"
                      type="email"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block group-focus-within:text-primary transition-colors">
                      PERUSAHAAN
                    </label>
                    <input
                      className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors py-3 font-body-md placeholder:opacity-30"
                      placeholder="Nama organisasi"
                      type="text"
                    />
                  </div>
                  <div className="relative group">
                    <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block group-focus-within:text-primary transition-colors">
                      LAYANAN
                    </label>
                    <select className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors py-3 font-body-md appearance-none">
                      <option>UI/UX Design</option>
                      <option>Web Development</option>
                      <option>App Development</option>
                      <option>Brand Identity</option>
                    </select>
                  </div>
                </div>
                <div className="relative group">
                  <label className="font-label-caps text-label-caps text-on-surface-variant mb-2 block group-focus-within:text-primary transition-colors">
                    PESAN ATAU TANTANGAN ANDA
                  </label>
                  <textarea
                    className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:outline-none transition-colors py-3 font-body-md placeholder:opacity-30 resize-none"
                    placeholder="Ceritakan sedikit tentang proyek atau tantangan yang sedang anda hadapi..."
                    rows={4}
                  ></textarea>
                </div>
                <MagneticButton className="w-full bg-primary text-on-primary py-5 rounded-full font-body-md font-bold text-body-lg shadow-lg flex items-center justify-center gap-3 mt-4">
                  Kirimkan Sekarang
                  <span className="material-symbols-outlined">send</span>
                </MagneticButton>
              </form>
              <p className="text-label-caps text-[10px] text-center text-on-surface-variant mt-6 uppercase tracking-wider">
                Dengan menekan tombol, Anda menyetujui Kebijakan Privasi kami.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </main>

      {/* FAQ Summary Section */}
      <section className="bg-surface-container-low py-[80px] border-y border-glass-border">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <ScrollReveal className="text-center mb-16">
            <span className="font-label-caps text-label-caps text-primary mb-4 block">PERTANYAAN UMUM</span>
            <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg">
              Mungkin Anda bertanya-tanya
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={100} className="glass-card p-8 rounded-lg">
              <h3 className="font-display-xl text-body-lg font-bold mb-3">Berapa lama estimasi pengerjaan?</h3>
              <p className="font-body-md text-on-surface-variant">
                Waktu pengerjaan sangat bervariasi tergantung kompleksitas. Rata-rata proyek MVP memakan waktu 8-12 minggu.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200} className="glass-card p-8 rounded-lg">
              <h3 className="font-display-xl text-body-lg font-bold mb-3">Apakah ada biaya konsultasi awal?</h3>
              <p className="font-body-md text-on-surface-variant">
                Tidak. Sesi diskusi ide awal (discovery session) selama 45 menit pertama sepenuhnya gratis dan tanpa ikatan.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300} className="glass-card p-8 rounded-lg">
              <h3 className="font-display-xl text-body-lg font-bold mb-3">Bagaimana model pembayarannya?</h3>
              <p className="font-body-md text-on-surface-variant">
                Kami biasanya menggunakan sistem Milestone-Based (per tahap) atau Retainer bulanan untuk kerja sama jangka panjang.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400} className="glass-card p-8 rounded-lg">
              <h3 className="font-display-xl text-body-lg font-bold mb-3">Apakah tim bisa on-site?</h3>
              <p className="font-body-md text-on-surface-variant">
                Kami bekerja secara Remote-First, namun siap melakukan kunjungan atau workshop on-site jika memang diperlukan oleh proyek.
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal className="mt-12 text-center">
            <Link
              className="text-primary font-bold text-body-lg inline-flex items-center gap-2 hover:gap-4 transition-all"
              href="/faq"
            >
              Lihat FAQ Lengkap <span className="material-symbols-outlined">chevron_right</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
