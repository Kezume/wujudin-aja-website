import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 flex flex-col items-center justify-center px-[32px] text-center overflow-hidden">
        <div className="absolute inset-0 mesh-bg -z-10"></div>
        <ScrollReveal className="max-w-4xl mx-auto space-y-6">
          <span className="font-label-caps text-label-caps text-primary border border-primary/20 bg-primary/5 px-4 py-1.5 rounded-full">
            DIGITAL PRODUCT STUDIO
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl">
            <TextReveal delay={100}>Ide Jadi Nyata.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Digital Product Studio & Technology Partner based in Indonesia,
            crafting high-end digital experiences that convert and scale.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
            <MagneticButton className="bg-primary text-on-primary px-10 py-4 rounded-lg font-body-md text-body-lg font-bold">
              Diskusikan Ide
            </MagneticButton>
            <MagneticButton className="border border-glass-border glass-card px-10 py-4 rounded-lg font-body-md text-body-lg font-bold">
              Lihat Portfolio
            </MagneticButton>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mt-20 w-full max-w-5xl relative" delay={200}>
          <div className="relative rounded-lg overflow-hidden shadow-2xl border border-glass-border">
            <img
              className="w-full h-auto object-cover"
              alt="Premium high-fidelity mockup"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkrboufuC-_f8FiaNp5c8vQsgdi-4oI-BIidKuNhCbkRMX04A_WSMq6mLoLTnhqiUIBD8D00h9arSSXMdzbnOM3zJ9XDfuiETTOTdj00Gx-ioxVihNhgOk1TowsGTl0lP5Xwvnpax2-VeEBdTQrv5WXasFtI3jinEgvj_-8ILakA_Rg9WM-3L644JJ5dgWeXa5iaJDlLkoRoYxAgnq2ex0fW-aN2RLosLjjLqBk8xLNex7YcAiFArm=w2048"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-purple/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full"></div>
        </ScrollReveal>
      </section>

      {/* Trusted By */}
      <section className="py-[80px] border-y border-glass-border bg-white">
        <ScrollReveal className="max-w-[1280px] mx-auto px-[32px]">
          <p className="text-center font-label-caps text-label-caps text-on-surface-variant/60 mb-10">
            DIPERCAYA OLEH PERUSAHAAN VISIONER
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="font-display-xl text-headline-lg-mobile text-on-surface">VELO</span>
            <span className="font-display-xl text-headline-lg-mobile text-on-surface">KINETIC</span>
            <span className="font-display-xl text-headline-lg-mobile text-on-surface">AURORA</span>
            <span className="font-display-xl text-headline-lg-mobile text-on-surface">NEXUS</span>
            <span className="font-display-xl text-headline-lg-mobile text-on-surface">VERTEX</span>
          </div>
        </ScrollReveal>
      </section>

      {/* Services Preview */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-xl">
            <span className="font-label-caps text-label-caps text-primary mb-4 block">SERVICES</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
              Solusi teknologi end-to-end untuk bisnis Anda.
            </h2>
          </div>
          <Link
            className="group flex items-center gap-2 font-body-md text-body-lg text-primary font-bold"
            href="/service"
          >
            Semua Layanan
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          <ScrollReveal delay={100} className="glass-card p-10 rounded-lg hover:scale-[1.02] transition-all cursor-default">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-8">
              <span className="material-symbols-outlined !text-4xl">web</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Web Development</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Website berperforma tinggi dengan arsitektur modern dan animasi halus
              untuk engagement maksimal.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200} className="glass-card p-10 rounded-lg hover:scale-[1.02] transition-all cursor-default">
            <div className="w-16 h-16 bg-accent-purple/10 rounded-xl flex items-center justify-center text-accent-purple mb-8">
              <span className="material-symbols-outlined !text-4xl">smartphone</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Mobile Apps</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Aplikasi iOS & Android yang intuitif dengan skalabilitas tinggi untuk
              melayani jutaan pengguna.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300} className="glass-card p-10 rounded-lg hover:scale-[1.02] transition-all cursor-default">
            <div className="w-16 h-16 bg-tertiary-container/10 rounded-xl flex items-center justify-center text-tertiary-container mb-8">
              <span className="material-symbols-outlined !text-4xl">design_services</span>
            </div>
            <h3 className="font-headline-lg text-headline-lg-mobile mb-4">UI/UX Design</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Desain digital yang mengutamakan user psychology dan estetika premium
              untuk brand Anda.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-inverse-surface py-[160px] text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <ScrollReveal className="mb-20">
            <span className="font-label-caps text-label-caps text-primary-fixed mb-4 block">FEATURED PROJECTS</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-surface-container-lowest">
              Mahakarya digital yang telah kami wujudkan.
            </h2>
          </ScrollReveal>
          <div className="space-y-32">
            <ScrollReveal className="flex flex-col md:flex-row gap-12 items-center group">
              <div className="md:w-3/5 overflow-hidden rounded-lg">
                <img
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="FinVelo Dashboard"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIkzkVCF-S1KtyYvk6l6C1iBC53_xFnqDZSWM9YGX-K-ytJcLZNlAUvIP0kmKFbynk-Ul0_0HH75TklyJar4Cmu0CTZFK0N5J5aQvONbqkRXXHt51LNzb8bgYD3CsGWIcfB1ErU0QD2d6DaGJcUl4us-sW10AKpbHBhC9og9F1Pg_CTooBn6sRKoOtkaLOjsM77GXKeFldzLjk97DYC7C9NFxhdjdei1-bHKibxOXGPiwT8gLxvhOX=w2048"
                />
              </div>
              <div className="md:w-2/5 space-y-6">
                <span className="font-label-caps text-label-caps text-primary-fixed">FINTECH / MOBILE APP</span>
                <h3 className="font-headline-lg text-headline-lg-mobile">FinVelo Dashboard</h3>
                <p className="font-body-md text-body-lg text-surface-variant/80">
                  Transformasi ekosistem pembayaran digital untuk startup fintech global
                  dengan fokus pada keamanan dan kecepatan transaksi.
                </p>
                <button className="flex items-center gap-3 font-bold border-b border-primary-fixed text-primary-fixed pb-2">
                  Lihat Studi Kasus <span className="material-symbols-outlined">north_east</span>
                </button>
              </div>
            </ScrollReveal>
            <ScrollReveal className="flex flex-col md:flex-row-reverse gap-12 items-center group">
              <div className="md:w-3/5 overflow-hidden rounded-lg">
                <img
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Vertex Living"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfirXwyCBVFNRX9HAczzwizM3nQIdiyr0TJDB5yx52iNVvGHCO96dtTrQz9WnapXB_XuUhnZk6WbUsCMvVXVEyLKk9np7Fo5hN_6ID-zEXQye6wDgringT7ZjjDFnamShg4jJruGn_CT4Vv9P1nl0_beDulaOjSC48vhus1Bfhu5POfkhsoEmGQ5st7S3QtIt8W_2yCmwugWFKDmx2ZpCaFgaqClmRvadMVPV2ouVogATaUOJE6z3a=w2048"
                />
              </div>
              <div className="md:w-2/5 space-y-6">
                <span className="font-label-caps text-label-caps text-primary-fixed">E-COMMERCE / WEB</span>
                <h3 className="font-headline-lg text-headline-lg-mobile">Vertex Living</h3>
                <p className="font-body-md text-body-lg text-surface-variant/80">
                  Platform e-commerce furniture mewah dengan fitur augmented reality
                  untuk visualisasi produk di ruangan nyata.
                </p>
                <button className="flex items-center gap-3 font-bold border-b border-primary-fixed text-primary-fixed pb-2">
                  Lihat Studi Kasus <span className="material-symbols-outlined">north_east</span>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Wujudin */}
      <section className="py-[160px] px-[32px]">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-20 items-center">
          <ScrollReveal className="relative aspect-square">
            <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
            <div className="absolute inset-10 rounded-lg overflow-hidden shadow-xl">
              <img
                className="w-full h-full object-cover"
                alt="Professional team"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMQ8O4lDGI00k2D2a7mxZZ0QIKJP63QTls8XHGy0E6JE-fBoXGetgE4aJJtBOHc4oQC6kMc68Zh1hTDkUed_PWKpq6VUtwrjlRt3dkescwSLPhTN4WjEhRwJCWU-cFRyYH2YvVrb36tJto3k67VkdsVvovk7fbxHLEG3LxjWLvxptOban8ewPDA5aqBKv11G9lGUr8DiuOFspJAk1xcUr3oXOsT8gzqK5xBeSOVHXgCgV3_7EajmY0=w2048"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-lg shadow-lg border border-glass-border">
              <div className="text-primary font-display-xl text-headline-lg">98%</div>
              <div className="font-body-md text-body-md text-on-surface-variant font-bold">Client Retention Rate</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="space-y-8">
            <span className="font-label-caps text-label-caps text-primary">PHILOSOPHY</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Mengapa memilih Wujudin?</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Kami tidak hanya membangun kode, kami membangun masa depan bisnis Anda. Setiap piksel dan setiap baris kode dirancang untuk memberikan nilai nyata.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 text-primary"><span className="material-symbols-outlined">check_circle</span></div>
                <div>
                  <h4 className="font-body-md text-body-lg font-bold">Kualitas Tanpa Kompromi</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">Standar engineering global untuk memastikan produk Anda aman dan tahan lama.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 text-primary"><span className="material-symbols-outlined">check_circle</span></div>
                <div>
                  <h4 className="font-body-md text-body-lg font-bold">Desain Berbasis Data</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">UI/UX yang divalidasi dengan riset untuk memaksimalkan ROI produk Anda.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 text-primary"><span className="material-symbols-outlined">check_circle</span></div>
                <div>
                  <h4 className="font-body-md text-body-lg font-bold">Kemitraan Jangka Panjang</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">Kami tumbuh bersama Anda melalui iterasi dan support pasca-launch.</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-[160px] bg-surface-container-lowest overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <ScrollReveal className="text-center mb-20">
            <span className="font-label-caps text-label-caps text-primary mb-4 block">PROCESS</span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Langkah mewujudkan ide Anda.</h2>
          </ScrollReveal>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-glass-border -translate-y-1/2"></div>
            <div className="grid md:grid-cols-4 gap-12 relative z-10">
              <ScrollReveal delay={100} className="space-y-6 group">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">01</div>
                <h4 className="font-body-md text-body-lg font-bold">Discovery</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Memahami visi, target market, dan tantangan teknis bisnis Anda.</p>
              </ScrollReveal>
              <ScrollReveal delay={200} className="space-y-6 group">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">02</div>
                <h4 className="font-body-md text-body-lg font-bold">Design</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Menciptakan blue-print visual dan user journey yang memikat.</p>
              </ScrollReveal>
              <ScrollReveal delay={300} className="space-y-6 group">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">03</div>
                <h4 className="font-body-md text-body-lg font-bold">Develop</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Implementasi teknis menggunakan teknologi terbaru dan best practices.</p>
              </ScrollReveal>
              <ScrollReveal delay={400} className="space-y-6 group">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">04</div>
                <h4 className="font-body-md text-body-lg font-bold">Launch</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Peluncuran produk dan optimasi performa secara berkelanjutan.</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <ScrollReveal className="space-y-8">
            <span className="material-symbols-outlined !text-6xl text-primary/20">format_quote</span>
            <blockquote className="font-headline-lg text-headline-lg-mobile md:text-headline-lg leading-tight">
              "Wujudin adalah partner paling andal yang pernah kami temui. Mereka tidak hanya paham kode, tapi juga paham bisnis kami."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-surface-container-high overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="Aditya Pratama"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjYcbZmJQpTOTqarz7AVY_tsTSx8MvouNtLp4CoINuRh1D5pESMCQUENVKWT3RvDjcqWdyPSWnrTOEYqfV0kbAf8sotGY-FzWqzpbMdTpmORwRrL6FTCFV51w7vnYnF0nVkcceLxhYBrQUr73U4OOMGx11Ke4dR0xq9CpHNKHgkrHcWzd0i5_0-TMkmp8f6byGXkb3WRLVnAwyhTbGtGJ6kS-jeDHjBlc2rIP8sUvSC2oiS8Q4U-PG=w2048"
                />
              </div>
              <div>
                <div className="font-body-md text-body-lg font-bold">Aditya Pratama</div>
                <div className="font-body-md text-body-md text-on-surface-variant">CEO, Kinetic Global</div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="bg-primary p-12 rounded-lg text-white flex flex-col justify-between">
            <h3 className="font-headline-lg text-headline-lg-mobile">Siap membawa ide Anda ke level selanjutnya?</h3>
            <div className="space-y-6">
              <p className="font-body-lg text-body-lg opacity-80">Jadwalkan sesi konsultasi gratis selama 30 menit dengan tim ahli kami hari ini.</p>
              <button className="bg-white text-primary px-10 py-4 rounded-lg font-bold hover:scale-105 transition-transform">
                Book a Call
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-[160px] text-center px-[32px] overflow-hidden">
        <div className="absolute inset-0 mesh-bg -z-10"></div>
        <ScrollReveal className="max-w-4xl mx-auto space-y-10">
          <h2 className="font-display-xl text-display-xl-mobile md:text-display-xl">Ayo Wujudkan Ide Anda.</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Mari berdiskusi tentang bagaimana teknologi dapat merevolusi bisnis Anda.
          </p>
          <div className="flex justify-center">
            <button className="bg-primary text-on-primary px-12 py-5 rounded-lg font-body-md text-body-lg font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Hubungi Kami Sekarang
            </button>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
