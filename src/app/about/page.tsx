import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";

export const metadata = {
  title: "Tentang Kami | Wujudin - Ide Jadi Nyata",
};

export default function About() {
  return (
    <main className="relative">
      {/* Atmospheric Backgrounds */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-accent-purple rounded-full atmospheric-glow"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-tertiary-fixed-dim rounded-full atmospheric-glow"></div>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-[32px] pt-section-padding-lg">
        <ScrollReveal className="max-w-4xl mx-auto">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-6 block">
            Our Legacy & Future
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-unit">
            <TextReveal delay={100}>Membangun Standar Baru Solusi Digital.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-8 max-w-2xl mx-auto">
            Kami bukan sekadar studio desain. Kami adalah mitra strategis yang
            mengubah ambisi kompleks menjadi pengalaman digital yang intuitif dan
            berdampak.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200} className="mt-section-padding-sm w-full max-w-[1280px] rounded-xl overflow-hidden aspect-video shadow-xl relative">
          <img
            className="w-full h-full object-cover"
            alt="Digital studio"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAclxIoTlV6XzffWRHt_zfOrMRyEaY8Eh0h5B9GbU2i0WXqXdI0VxjURVX73YwE_h_-45ZDRqd8d35HXZbqrrJlk9jQHS5bbDVXCX6CA60Ii9jkhQQfU5LMaCAi_peZyvcn4uF6Q5Gar55PEl3cfRQ3Mb5OeziA3qdpgomQYWARmtzCbR1Qcws0SNEK-G48BMNq0ZDEG8nMUZZm4Jan3TjcwdTlXmY2u3E3GhDouUP1gAuXsxRz9x9a=w2048"
          />
        </ScrollReveal>
      </section>

      {/* Company Story (Editorial Layout) */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <ScrollReveal className="md:col-span-6 order-2 md:order-1">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-8">
              Berawal dari Keinginan untuk <span className="italic font-normal">Menyederhanakan.</span>
            </h2>
            <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
              <p>
                Didirikan pada tahun 2020, Wujudin lahir dari frustrasi terhadap
                lanskap digital yang semakin bising dan rumit. Kami melihat
                terlalu banyak produk hebat yang terkubur oleh antarmuka yang
                membingungkan.
              </p>
              <p>
                Filosofi "Ide Jadi Nyata" bukan sekadar slogan. Ini adalah janji
                kami untuk membuang segala hal yang tidak esensial, menyisakan
                inti dari fungsionalitas dan keindahan. Kami percaya bahwa
                teknologi terbaik adalah teknologi yang terasa tidak ada—yang
                bekerja dengan mulus mendukung kebutuhan manusia.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="md:col-span-5 md:col-start-8 order-1 md:order-2">
            <div className="aspect-[4/5] rounded-lg overflow-hidden glass-card p-4">
              <img
                className="w-full h-full object-cover rounded-lg shadow-sm"
                alt="Digital wireframes"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj7vnZ7tuMiYlH67abYc7PK3_cT-vc0BJHECNylY7C1hk1PNqvGmAroxr4GmGw782M1xMu4o_y842RzDxyR4XbRcA9i32Pv2a7cNlLubJcgDAmTFbU965GP0sACWUHcFXVNLFgPsN1tSIYWGoSVOwu2y6dGpRa-lyQ_p3dVnUwxmmDgXLFZjt8U3QPc8d1ZrKZ_Xt5OeqG7mDwndYgphW_iKam5_jMYcd-dMBOY3W-dZr11YznVFau=w2048"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission (Bento Grid) */}
      <section className="py-[160px] bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal className="md:col-span-1 flex flex-col justify-center">
              <h3 className="font-headline-lg text-headline-lg-mobile mb-4">
                Arah & <br />Tujuan.
              </h3>
              <p className="text-on-surface-variant">
                Menentukan jalur masa depan digital melalui keunggulan desain dan
                integritas teknis.
              </p>
            </ScrollReveal>
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <ScrollReveal delay={100} className="bg-surface p-10 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">visibility</span>
                <h4 className="font-headline-lg text-headline-lg-mobile-sm text-[24px] mb-4">Visi Kami</h4>
                <p className="text-on-surface-variant font-body-md">
                  Menjadi katalisator global di mana setiap ide inovatif dapat
                  diakses, dinavigasi dengan mudah, dan dinikmati oleh semua
                  orang tanpa hambatan teknis.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={200} className="bg-surface p-10 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <span className="material-symbols-outlined text-primary text-4xl mb-6">rocket_launch</span>
                <h4 className="font-headline-lg text-headline-lg-mobile-sm text-[24px] mb-4">Misi Kami</h4>
                <p className="text-on-surface-variant font-body-md">
                  Membangun ekosistem produk digital yang mengutamakan manusia,
                  menggunakan standar desain tertinggi untuk menciptakan dampak
                  nyata bagi bisnis dan pengguna.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values (Vertical Rhythm) */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="font-label-caps text-label-caps text-primary mb-4 block">Our DNA</span>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
            Nilai yang Menjiwai Setiap Piksel.
          </h2>
        </ScrollReveal>
        <div className="space-y-12">
          <ScrollReveal delay={100} className="group flex flex-col md:flex-row items-start border-b border-outline-variant pb-12 transition-all">
            <span className="font-display-xl text-headline-lg opacity-10 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 mr-12">01</span>
            <div className="mt-4 md:mt-0">
              <h3 className="font-headline-lg text-headline-lg-mobile-sm text-[32px] mb-4">Radical Simplicity</h3>
              <p className="text-body-lg text-on-surface-variant max-w-3xl">
                Kami percaya bahwa 'lebih sedikit' adalah 'lebih banyak'. Kami
                terus-menerus menantang diri untuk menyederhanakan alur kerja yang
                rumit menjadi sesuatu yang dapat dipahami dalam hitungan detik.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="group flex flex-col md:flex-row items-start border-b border-outline-variant pb-12 transition-all">
            <span className="font-display-xl text-headline-lg opacity-10 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 mr-12">02</span>
            <div className="mt-4 md:mt-0">
              <h3 className="font-headline-lg text-headline-lg-mobile-sm text-[32px] mb-4">Human-First Precision</h3>
              <p className="text-body-lg text-on-surface-variant max-w-3xl">
                Teknologi harus melayani manusia, bukan sebaliknya. Setiap
                keputusan desain yang kami ambil didasarkan pada empati dan
                pemahaman mendalam tentang perilaku pengguna.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={300} className="group flex flex-col md:flex-row items-start border-b border-outline-variant pb-12 transition-all">
            <span className="font-display-xl text-headline-lg opacity-10 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 mr-12">03</span>
            <div className="mt-4 md:mt-0">
              <h3 className="font-headline-lg text-headline-lg-mobile-sm text-[32px] mb-4">Timeless Aesthetics</h3>
              <p className="text-body-lg text-on-surface-variant max-w-3xl">
                Kami tidak mengejar tren sesaat. Kami menciptakan identitas visual
                yang tetap relevan dan elegan bahkan sepuluh tahun dari sekarang.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-[160px] bg-inverse-surface text-surface">
        <div className="max-w-[1280px] mx-auto px-[32px]">
          <ScrollReveal className="mb-16">
            <h2 className="font-headline-lg text-headline-lg-mobile">Perjalanan Kami.</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ScrollReveal delay={100} className="border-l-2 border-primary-fixed-dim pl-8 py-4 relative">
              <div className="absolute -left-[9px] top-4 w-4 h-4 bg-primary rounded-full"></div>
              <span className="font-label-caps text-primary-fixed-dim block mb-2">2020</span>
              <h4 className="font-bold text-xl mb-2">The Genesis</h4>
              <p className="text-surface-variant text-sm">
                Wujudin didirikan di Jakarta sebagai butik desain dengan tim
                beranggotakan 3 orang kreatif visioner.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200} className="border-l-2 border-primary-fixed-dim pl-8 py-4 relative">
              <div className="absolute -left-[9px] top-4 w-4 h-4 bg-primary rounded-full"></div>
              <span className="font-label-caps text-primary-fixed-dim block mb-2">2021</span>
              <h4 className="font-bold text-xl mb-2">Expansion</h4>
              <p className="text-surface-variant text-sm">
                Berhasil menyelesaikan 50+ proyek dan mulai merambah ke
                pengembangan produk full-stack.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300} className="border-l-2 border-primary-fixed-dim pl-8 py-4 relative">
              <div className="absolute -left-[9px] top-4 w-4 h-4 bg-primary rounded-full"></div>
              <span className="font-label-caps text-primary-fixed-dim block mb-2">2022</span>
              <h4 className="font-bold text-xl mb-2">Global Recognition</h4>
              <p className="text-surface-variant text-sm">
                Mendapatkan klien internasional pertama dan memenangkan penghargaan
                desain regional.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400} className="border-l-2 border-primary-fixed-dim pl-8 py-4 relative">
              <div className="absolute -left-[9px] top-4 w-4 h-4 bg-primary rounded-full"></div>
              <span className="font-label-caps text-primary-fixed-dim block mb-2">2024</span>
              <h4 className="font-bold text-xl mb-2">Beyond Design</h4>
              <p className="text-surface-variant text-sm">
                Bertransformasi menjadi studio produk strategis yang mendefinisikan
                standar baru solusi digital.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-[160px] px-[32px]">
        <ScrollReveal className="max-w-4xl mx-auto glass-card rounded-xl p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-8">
            Siap Wujudkan Ide Besar Anda?
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-12">
            Mari kita berkolaborasi untuk menciptakan sesuatu yang benar-benar bermakna.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <MagneticButton className="bg-primary text-on-primary px-10 py-5 rounded-full font-body-md font-bold text-lg hover:scale-105 transition-transform">
              Diskusikan Proyek
            </MagneticButton>
            <MagneticButton className="border border-outline text-on-surface px-10 py-5 rounded-full font-body-md font-bold text-lg hover:bg-surface-container transition-colors">
              Lihat Portfolio
            </MagneticButton>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
