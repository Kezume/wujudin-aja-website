import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";
import Link from "next/link";

export const metadata = {
  title: "Layanan - Wujudin | Digital Product Studio",
};

export default function Services() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[819px] flex flex-col justify-center items-center text-center px-[32px] pt-32 pb-section-padding-sm mesh-gradient overflow-hidden">
        <div className="absolute inset-0 z-0"></div>
        <ScrollReveal className="relative z-10 max-w-4xl">
          <span className="font-label-caps text-label-caps text-primary bg-primary/10 px-4 py-2 rounded-full mb-8 inline-block">
            OUR EXPERTISE
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-6">
            <TextReveal delay={100}>Layanan Kami Mewujudkan Ambisi Anda.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Dari konsep abstrak hingga produk digital yang siap mendominasi pasar. Kami menggabungkan presisi teknis dengan estetika editorial.
          </p>
        </ScrollReveal>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-primary text-4xl">arrow_downward</span>
        </div>
      </section>

      {/* Service 1: Web Dev (Light) */}
      <section className="py-[160px] px-[32px] bg-surface overflow-hidden">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="md:col-span-6 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl">language</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Web Development</h2>
            </div>
            <p className="text-body-lg text-on-surface-variant">
              Arsitektur web yang kokoh dengan performa kilat. Kami membangun situs yang bukan sekadar brosur digital, melainkan mesin pertumbuhan bisnis Anda.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="font-body-md font-bold">Teknologi Modern: React, Next.js, & Node.js</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                <span className="font-body-md font-bold">SEO & Core Web Vitals Optimized</span>
              </div>
            </div>
            <div className="pt-6 border-t border-glass-border">
              <p className="font-label-caps text-label-caps text-outline mb-4">WORKFLOW</p>
              <div className="flex flex-wrap gap-4 text-sm font-body-md">
                <div className="opacity-60">Audit</div>
                <div className="text-primary font-bold">→ Wireframe</div>
                <div className="opacity-60">→ Code</div>
                <div className="opacity-60">→ Deploy</div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="md:col-span-6 relative">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl border border-glass-border group relative z-10">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Web Development mockup"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvBdqtRc2rD2dfd_-xot1ISLdcKPwVsVp0cdRcHVzZ9v8R_RaTTRu206R9mxVkl_jfknUy4y_IodysWlG4RMWlJUozeH2plE_W6ZqW4b9tI1OEO_UyUPniUtF58eK66tw616PUIlEMEkcHh1XDc7A8U0uCx1jJdvnnot7K-qFz-H4tlqfh2azWq-Pb6_jpoRen31vHPbBG_WKMwfTCgkFbJRQfmr-k54nvze80UU3iWoWfGgdhdCId=w2048"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-accent-purple/20 blur-3xl rounded-full"></div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service 2: Mobile App (Dark) */}
      <section className="py-[160px] px-[32px] bg-inverse-surface text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <ScrollReveal delay={100} className="md:col-span-6 md:order-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary-fixed">
                <span className="material-symbols-outlined text-4xl">smartphone</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Mobile App Development</h2>
            </div>
            <p className="text-body-lg text-primary-fixed-dim">
              Pengalaman native di genggaman tangan. Kami merancang aplikasi iOS dan Android yang intuitif, cepat, dan membuat user ingin kembali lagi.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h4 className="font-bold text-primary-fixed mb-2">Cross-Platform</h4>
                <p className="text-sm opacity-70">Satu codebase untuk iOS & Android via Flutter/React Native.</p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h4 className="font-bold text-primary-fixed mb-2">Offline-First</h4>
                <p className="text-sm opacity-70">Sinkronisasi data cerdas tanpa bergantung koneksi stabil.</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-primary-fixed font-bold hover:gap-4 transition-all">
              Pelajari Arsitektur Kami <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </ScrollReveal>
          <ScrollReveal className="md:col-span-6 md:order-1 relative">
            <div className="relative flex justify-center">
              <div className="w-64 h-[500px] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden relative z-10">
                <img
                  className="w-full h-full object-cover"
                  alt="Mobile App mockup"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjh2UjPr834QkDm50TLakAzy09xz2xxlpWFlFzUPkeMoKyLJSloEus4zUc_vJkX3k1ewzFuvGf_S8bXUjaB8eTQUqBCdqE2gfE9dthHu1bigRS4I2-efQ6SsKZ261Aq7xnzDImvhly66UEhTnjugOD4W4pDNFVcBWSi5WGlhs9OslL8Q-HffBqJcdPF9PGNseWzgo3HFwWfyZJ0tVU0jWHdc6nVR4RhLlBTbrtRsmynZn-rwYumngF=w2048"
                />
              </div>
              {/* Floating decorative elements */}
              <div className="absolute top-20 -left-10 p-6 bg-white/10 backdrop-blur-md rounded-2xl z-20 text-white border border-white/20 animate-pulse hidden md:block">
                <span className="material-symbols-outlined text-primary-fixed block mb-2">bolt</span>
                <div className="text-xs font-bold text-primary-fixed">99.9% Uptime</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service 3: UI/UX (Light) */}
      <section className="py-[160px] px-[32px] bg-surface-container-low overflow-hidden">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal className="text-center mb-20 max-w-3xl mx-auto">
            <span className="font-label-caps text-label-caps text-tertiary-container bg-tertiary-fixed/30 px-4 py-2 rounded-full mb-6 inline-block">
              AESTHETIC & LOGIC
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">UI/UX Design Studio</h2>
            <p className="text-body-lg text-on-surface-variant">
              Kami tidak hanya membuat gambar yang bagus. Kami menciptakan sistem visual yang berbicara, membimbing, dan mengonversi.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Cards with different glass effects */}
            <ScrollReveal delay={100} className="p-10 bg-surface rounded-xl border border-glass-border shadow-sm hover:-translate-y-2 transition-transform duration-500">
              <span className="material-symbols-outlined text-primary text-5xl mb-6">draw</span>
              <h3 className="font-headline-lg-mobile mb-4">Visual Identity</h3>
              <p className="text-on-surface-variant mb-6">
                Membangun bahasa visual yang konsisten di semua titik kontak digital brand Anda.
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Design Systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Iconography
                </li>
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={200} className="p-10 bg-primary text-white rounded-xl border border-primary/20 shadow-xl hover:-translate-y-2 transition-transform duration-500">
              <span className="material-symbols-outlined text-white text-5xl mb-6">touch_app</span>
              <h3 className="font-headline-lg-mobile mb-4">User Experience</h3>
              <p className="opacity-80 mb-6">
                Riset mendalam dan prototyping untuk memastikan navigasi yang tanpa hambatan bagi pengguna.
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> User Journey Mapping
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Interaction Design
                </li>
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={300} className="p-10 bg-surface rounded-xl border border-glass-border shadow-sm hover:-translate-y-2 transition-transform duration-500">
              <span className="material-symbols-outlined text-primary text-5xl mb-6">analytics</span>
              <h3 className="font-headline-lg-mobile mb-4">Usability Testing</h3>
              <p className="text-on-surface-variant mb-6">
                Validasi ide dengan data nyata. Kami memastikan desain kami benar-benar berfungsi.
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> A/B Testing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span> Heatmap Analysis
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Service 4: AI & Future (Dark) */}
      <section className="py-[160px] px-[32px] bg-black text-white relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal className="space-y-8">
            <div className="w-20 h-20 rounded-full border border-accent-purple/50 flex items-center justify-center animate-pulse">
              <span className="material-symbols-outlined text-accent-purple text-5xl">psychology</span>
            </div>
            <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg leading-tight">
              AI & Intelligent Systems
            </h2>
            <p className="text-body-lg text-primary-fixed-dim">
              Masa depan adalah otomatisasi. Kami mengintegrasikan kecerdasan buatan untuk mengoptimalkan operasional dan menciptakan pengalaman pengguna yang personal.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-accent-purple font-display-xl opacity-20">01</div>
                <div>
                  <h4 className="font-bold mb-1">Custom LLM Integration</h4>
                  <p className="text-sm opacity-60">Asisten cerdas yang dilatih dengan data spesifik bisnis Anda.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-accent-purple font-display-xl opacity-20">02</div>
                <div>
                  <h4 className="font-bold mb-1">Predictive Analytics</h4>
                  <p className="text-sm opacity-60">Mengantisipasi tren dan perilaku pasar dengan algoritma ML.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-2">
            <img
              className="rounded-xl w-full h-96 object-cover opacity-80"
              alt="AI visualization"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuCXEIU2ZbTIoclUGHsxiTp2SEuWI8RBU9g-GLpnIStbuFDshzzMSE7JNJwlzh_N2QQASPeXIMS1uslVwIP0u-ON_2Ub3VtznDe7JI2De8ZC7HJx5bPuPyQH2KinzYOTBzAzuoP7NEJWcpKwYHxno3lw19LfnID_0lJ8A4TpQjz6YvP48XAgEw8QvDZrFXRZ4dBzJIgq5rB1e8qTBsRj43rl5IBAOzpX5FOOxnix92H6w34_hqSdwr=w2048"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Service 5: Dashboard & Info System (Light) */}
      <section className="py-[160px] px-[32px] bg-surface overflow-hidden">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-16 items-center">
          <ScrollReveal className="w-full md:w-1/2 order-2 md:order-1">
            <div className="relative">
              <div className="bg-surface-container rounded-lg p-4 shadow-2xl border border-glass-border relative z-10">
                <img
                  className="w-full rounded border border-glass-border"
                  alt="Dashboard interface"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-SuARTn4mEHxIJFCKA6K0GT0fyuaYSpuyl5xYpER95DDYVlgDcI05aI1TWs-913_cscqv07BGFWylTSfzliw1qWrYoKlrcLk1z0xmY3vcuXHjo5vRyjm9SbfSwuEooes5vJKZp92x1_RyOjZ4WMv-KitmvQBqJhQPDbhjT8WXNlhxnsCwAr7b-eBZhhBW1XrowUd8kEHutxYUfMwGopKDuFdtVwwU99D8bcY-lus2fSNuhLLGsNR-=w2048"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="w-full md:w-1/2 order-1 md:order-2 space-y-8">
            <span className="material-symbols-outlined text-primary text-6xl">dashboard_customize</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Information Systems & Dashboards</h2>
            <p className="text-body-lg text-on-surface-variant">
              Ubah data mentah menjadi wawasan yang dapat ditindaklanjuti. Kami membangun sistem manajemen internal yang kompleks namun tetap mudah digunakan.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <div className="text-3xl font-display-xl text-primary mb-1">90%</div>
                <p className="text-xs font-label-caps text-outline">PENINGKATAN EFISIENSI</p>
              </div>
              <div>
                <div className="text-3xl font-display-xl text-primary mb-1">Real-time</div>
                <p className="text-xs font-label-caps text-outline">DATA SYNCHRONIZATION</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-[160px] px-[32px] bg-primary relative overflow-hidden">
        <ScrollReveal className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg mb-8">
            Punya Proyek yang Menantang?
          </h2>
          <p className="text-body-lg mb-12 opacity-90">
            Mari bicara. Kami siap membantu Anda menavigasi kompleksitas digital dan membangun produk yang luar biasa.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <MagneticButton className="bg-white text-primary px-10 py-5 rounded-full font-display-xl text-body-lg font-bold shadow-xl">
              Mulai Konsultasi Gratis
            </MagneticButton>
            <MagneticButton className="border border-white/30 backdrop-blur-sm px-10 py-5 rounded-full font-display-xl text-body-lg font-bold">
              Lihat Portfolio Kami
            </MagneticButton>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
