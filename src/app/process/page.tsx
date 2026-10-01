import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";

export const metadata = {
  title: "Proses Kerja | Wujudin - Ide Jadi Nyata",
};

export default function Process() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        <ScrollReveal className="relative z-10 text-center px-[32px] max-w-5xl mx-auto">
          <span className="font-label-caps text-label-caps text-primary border border-primary/20 px-4 py-2 rounded-full mb-8 inline-block bg-primary/5">
            METODOLOGI KAMI
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8 leading-[1.1]">
            <TextReveal delay={100}>Bagaimana Ide Anda Menjadi Nyata.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
            Kami menggabungkan visi kreatif dengan presisi teknis untuk membangun produk digital kelas dunia melalui kolaborasi transparan.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <MagneticButton className="bg-primary text-white px-8 py-4 rounded-xl font-body-md flex items-center gap-2 group">
              Pelajari Proses
              <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">arrow_downward</span>
            </MagneticButton>
          </div>
        </ScrollReveal>
        {/* Decorative Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-purple/10 rounded-full blur-[160px] -z-10"></div>
      </section>

      {/* Step 1: Discovery */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto" id="discovery">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <ScrollReveal className="lg:col-span-5">
            <span className="font-label-caps text-label-caps text-primary mb-4 block">01 / DISCOVERY</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">Memahami Akar Permasalahan</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              Kami tidak hanya membangun apa yang Anda minta, tapi apa yang Anda butuhkan. Melalui workshop intensif dan riset pasar, kami menggali potensi terdalam dari ide Anda.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Market Analysis & Benchmarking
              </li>
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                User Persona Mapping
              </li>
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Stakeholder Interviews
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={200} className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden aspect-video shadow-2xl relative group">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Discovery session"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK97-KqFCn1QTcQS0bPxzlqv_Tn5iCXuKqHKRpe83ndBqdfqVVZ8e8WPCNYQCmSPNfywl5RBhIbdjrV59Tqt1EAFkpNrDCCVKZPt6UlAvFdcvC_fEutCZtCWbV3O0IZunS1f6sgCYf9Glr6Z9YLe5XCG5koG7gJ-wJGPsvYDrRJeN8aaSM3zzT-fZFGUEO0kIzDH3eIPwkT6JdrWBBJ8qcFpwnrh-6lg5GlcTJPsj0u2N1cUxUYuv8=w2048"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Step 2: Planning (Dark/Accent Section) */}
      <section className="bg-inverse-surface py-[160px] text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <ScrollReveal delay={100} className="bg-surface/5 p-8 rounded-xl backdrop-blur-md border border-white/10 hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4">architecture</span>
                  <h4 className="font-display-xl text-xl mb-2">Sitemap</h4>
                  <p className="text-white/70 text-sm">Struktur informasi yang logis dan intuitif.</p>
                </ScrollReveal>
                <ScrollReveal delay={200} className="bg-surface/5 p-8 rounded-xl backdrop-blur-md border border-white/10 mt-8 hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-4xl text-tertiary-fixed-dim mb-4">timeline</span>
                  <h4 className="font-display-xl text-xl mb-2">Roadmap</h4>
                  <p className="text-white/70 text-sm">Garis waktu pengerjaan yang terukur dan pasti.</p>
                </ScrollReveal>
                <ScrollReveal delay={300} className="bg-surface/5 p-8 rounded-xl backdrop-blur-md border border-white/10 hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-4xl text-accent-purple mb-4">description</span>
                  <h4 className="font-display-xl text-xl mb-2">Product Spec</h4>
                  <p className="text-white/70 text-sm">Dokumentasi teknis yang komprehensif.</p>
                </ScrollReveal>
                <ScrollReveal delay={400} className="bg-surface/5 p-8 rounded-xl backdrop-blur-md border border-white/10 mt-8 hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-4xl text-on-primary-container mb-4">group</span>
                  <h4 className="font-display-xl text-xl mb-2">Team Sync</h4>
                  <p className="text-white/70 text-sm">Alokasi sumber daya ahli yang tepat.</p>
                </ScrollReveal>
              </div>
            </div>
            <ScrollReveal className="lg:col-span-5 order-1 lg:order-2">
              <span className="font-label-caps text-label-caps text-primary-fixed mb-4 block">02 / PLANNING</span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">Membangun Cetak Biru Kesuksesan</h2>
              <p className="font-body-lg text-body-lg text-surface-variant mb-8">
                Persiapan adalah setengah dari kemenangan. Kami merancang arsitektur informasi dan roadmap teknis yang akan memandu seluruh proses pembangunan.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Step 3: UI/UX Design */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-label-caps text-label-caps text-primary mb-4 block">03 / UI & UX DESIGN</span>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">Estetika yang Berfokus pada Pengguna</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Kami menciptakan desain yang tidak hanya memanjakan mata, tetapi juga memberikan pengalaman penggunaan yang mulus dan bermakna.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal delay={100} className="group">
            <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6 shadow-lg border border-glass-border">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt="Wireframing"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL8d2_ggV2HWdBF4I1DF6D4on9bhks55reda83ykHgbQkNOwyyjhhTaRe3UUbCmCWiiUQtDAMThCafTaa741-uyKEUhgo75vhh5mSmBR4u_Q4StJtqrpxW-x1NeMjy6xO13jpQSmH3CBIhzXJ8U4ZlOvAXGX1d5IypRs0szLNCwnoih4glhxWRG4JZRkJbD3Jb2WnLAztENtIkIjV9VB031Mj3Unt6ptMNHSnitBBkBroPtuZIHysH=w2048"
              />
            </div>
            <h3 className="font-display-xl text-2xl mb-2">Wireframing</h3>
            <p className="text-on-surface-variant">Fokus pada fungsionalitas dan alur navigasi tanpa distraksi visual.</p>
          </ScrollReveal>
          <ScrollReveal delay={200} className="group translate-y-0 md:translate-y-12 mt-8 md:mt-0">
            <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6 shadow-lg border border-glass-border">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt="Visual Identity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH_RdE8Lcq1uuylPkvTSVqjquvG-EBtpdMFHP6Q_QtsDvi_qUQiPqXr2SRXTJrdTILSrDapUDRmyhdZINGqTFY3S68HTWNYBuudtl6haC_6xS1-ERO_5R5_1ERTn1IA1S6fhOVyiMqYUugBPmlFmoCz0aZFxTyZj7PjPEDD4BFmMl6_yq-siPBhZLK7FxCwWT9ucTgjZWs6bi5YTqu3h2mnUaY0KgelAdq3pRcAyH68-GN8GWxknDw=w2048"
              />
            </div>
            <h3 className="font-display-xl text-2xl mb-2">Visual Identity</h3>
            <p className="text-on-surface-variant">Membangun bahasa desain yang unik dan konsisten untuk brand Anda.</p>
          </ScrollReveal>
          <ScrollReveal delay={300} className="group mt-8 md:mt-0">
            <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6 shadow-lg border border-glass-border">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt="Prototyping"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHd_X73zgtbVxuj-NeWom5-C50WcVtd4lB76u4FPjroBOrwbn0JpDm9Dy99NuIR2TfdU85MZReMQK3w3Cyihtk-zD2UJD7eB_eF7Og7AiRgVTeEnk-VaKZzmDTXW0S4U-YXRQeOy-dHeKi0NQv_KTj094coeL6m3sEqT6iqV8pj2BBtRI48oJaQ__lSYld892X9F-C1ayAsNoGfPq4bB78xbOrybGoLmHTLs4jaq9GMpgK2_c1SJIW=w2048"
              />
            </div>
            <h3 className="font-display-xl text-2xl mb-2">Prototyping</h3>
            <p className="text-on-surface-variant">Simulasi pengalaman nyata sebelum masuk ke tahap pengembangan.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Step 4: Development (Bento Style) */}
      <section className="py-[160px] bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <ScrollReveal className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="font-label-caps text-label-caps text-primary mb-4 block">04 / DEVELOPMENT</span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Kode yang Solid & Skalabel</h2>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-sm">
              Insinyur kami menulis kode yang bersih, efisien, dan siap menghadapi jutaan pengguna.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ScrollReveal delay={100} className="md:col-span-2 bg-white p-10 rounded-xl border border-glass-border shadow-sm flex flex-col justify-between h-80 hover:shadow-md transition-shadow">
              <div className="material-symbols-outlined text-5xl text-primary">developer_board</div>
              <div>
                <h4 className="font-display-xl text-2xl mb-2">Full-stack Excellence</h4>
                <p className="text-on-surface-variant">Pembangunan frontend yang responsif dan backend yang tangguh secara paralel.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="bg-primary text-white p-10 rounded-xl shadow-lg flex flex-col justify-between h-80 hover:shadow-xl transition-shadow">
              <div className="material-symbols-outlined text-5xl">bolt</div>
              <div>
                <h4 className="font-display-xl text-2xl mb-2">Agile Sprints</h4>
                <p className="text-white/80">Iterasi cepat dengan demo berkala setiap dua minggu.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300} className="bg-white p-10 rounded-xl border border-glass-border shadow-sm flex flex-col justify-between h-80 hover:shadow-md transition-shadow">
              <div className="material-symbols-outlined text-5xl text-tertiary">cloud_sync</div>
              <div>
                <h4 className="font-display-xl text-2xl mb-2">API Integration</h4>
                <p className="text-on-surface-variant">Konektivitas sistem yang lancar dan aman.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Step 5 & 6: Testing & Deployment (Asymmetric) */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-purple/20 rounded-full blur-3xl"></div>
            <ScrollReveal delay={100} className="relative glass-card p-8 rounded-xl border-glass-border z-10 bg-white/60">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-error">bug_report</span>
                </div>
                <h3 className="font-display-xl text-xl">Quality Assurance</h3>
              </div>
              <p className="text-on-surface-variant mb-6 italic">
                "No compromise on quality. Every pixel and every line of code is scrutinized before the world sees it."
              </p>
              <div className="space-y-3">
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[98%]"></div>
                </div>
                <div className="flex justify-between text-xs font-label-caps">
                  <span>TESTING COVERAGE</span>
                  <span>98%</span>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="mt-8 ml-0 md:ml-12 glass-card p-8 rounded-xl border-glass-border bg-white/60">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-tertiary-fixed">rocket_launch</span>
                </div>
                <h3 className="font-display-xl text-xl">Deployment</h3>
              </div>
              <p className="text-on-surface-variant">Peluncuran strategis dengan monitoring real-time.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal>
            <span className="font-label-caps text-label-caps text-primary mb-4 block">05 & 06 / QA & LAUNCH</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">Kesempurnaan Sebelum Publikasi</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              Kami melakukan pengujian menyeluruh mulai dari unit testing hingga user acceptance testing (UAT) untuk memastikan produk Anda siap bersaing di pasar.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-surface-container-highest rounded-full text-sm font-body-md">Stress Testing</span>
              <span className="px-4 py-2 bg-surface-container-highest rounded-full text-sm font-body-md">Security Audit</span>
              <span className="px-4 py-2 bg-surface-container-highest rounded-full text-sm font-body-md">Cross-browser Check</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Step 7: Maintenance */}
      <section className="py-[160px] bg-primary text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-[32px] text-center">
          <ScrollReveal>
            <span className="font-label-caps text-label-caps text-primary-fixed mb-4 block">07 / MAINTENANCE</span>
            <h2 className="font-display-xl text-headline-lg-mobile md:text-display-xl mb-12">Kemitraan Jangka Panjang</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={100} className="p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors text-left md:text-center">
              <h4 className="font-display-xl text-2xl mb-4">Support 24/7</h4>
              <p className="text-white/80">Kami selalu siap membantu Anda menghadapi tantangan teknis kapan pun dibutuhkan.</p>
            </ScrollReveal>
            <ScrollReveal delay={200} className="p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors text-left md:text-center">
              <h4 className="font-display-xl text-2xl mb-4">Performance Opt.</h4>
              <p className="text-white/80">Pembaruan berkala untuk memastikan aplikasi tetap berjalan cepat dan efisien.</p>
            </ScrollReveal>
            <ScrollReveal delay={300} className="p-8 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors text-left md:text-center">
              <h4 className="font-display-xl text-2xl mb-4">Scalability Planning</h4>
              <p className="text-white/80">Menyesuaikan infrastruktur seiring dengan pertumbuhan bisnis Anda.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[160px] px-[32px] text-center relative overflow-hidden">
        <ScrollReveal className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg mb-8">
            Siap Mewujudkan Ide Besar Anda?
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-12">
            Bergabunglah dengan puluhan brand yang telah bertransformasi bersama Wujudin.
          </p>
          <MagneticButton className="bg-primary text-white px-10 py-5 rounded-xl font-display-xl text-xl shadow-2xl shadow-primary/30">
            Mulai Konsultasi Gratis
          </MagneticButton>
        </ScrollReveal>
      </section>
    </main>
  );
}
