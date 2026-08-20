import MagneticButton from "@/components/MagneticButton";
import Link from "next/link";

export const metadata = {
  title: "Wujudin | 404 - Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center pt-32 px-[32px] overflow-hidden">
      {/* Atmospheric Background elements */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(191,119,255,0.15)_0%,rgba(191,119,255,0)_70%)] blur-[80px] -z-10 top-[-100px] right-[-200px]"></div>
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(191,119,255,0.15)_0%,rgba(191,119,255,0)_70%)] blur-[80px] -z-10 bottom-[-200px] left-[-200px] opacity-50"></div>

      <section className="max-w-4xl w-full flex flex-col items-center text-center relative z-10">
        {/* Abstract Floating Graphic */}
        <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center mb-12">
          {/* ThreeJS/Abstract Graphic Component */}
          <div className="absolute inset-0 floating-anim flex items-center justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-xl bg-white/20 backdrop-blur-xl border border-glass-border shadow-2xl flex items-center justify-center overflow-hidden rotate-12 group hover:rotate-0 transition-transform duration-700">
              {/* High-end placeholder for 3D/Abstract visual */}
              <div
                className="absolute inset-0 opacity-80 bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9wK8Kar0T1j8Y7PBXrWjFqdMjayOnYcBJprArEh7hpZiFvbAzI5eyQfIhRKFfDmzEplfKeWKfgo7M5IWmxaoag6UYGVEg-eFT4DompFFEMhpfjNcI7JFRB8t1Eh_7aOOVV_hdBhOdvWh24pBKMSBV-UJjVoBhv9UR29CV4HpkNGGBOBWFy6H3LjyFay8V4ruVQFJzxRsyubRMguLn9JTNf7fWxgB6NznlmKFbYG7tIyExXL_r_adi')" }}
              ></div>
              <span className="material-symbols-outlined text-primary text-[80px] md:text-[120px] opacity-40 mix-blend-overlay">construction</span>
            </div>
            {/* Smaller floating elements for depth */}
            <div className="absolute -top-10 -right-4 w-24 h-24 rounded-full bg-accent-purple/20 backdrop-blur-md border border-white/30 animate-[floating_8s_ease-in-out_infinite_1s]"></div>
            <div className="absolute -bottom-6 -left-10 w-32 h-32 rounded-lg bg-primary/10 backdrop-blur-md border border-white/30 animate-[floating_7s_ease-in-out_infinite_0.5s] rotate-45"></div>
          </div>
          {/* Huge 404 Watermark */}
          <h1 className="absolute font-display-xl text-[120px] md:text-[240px] text-primary opacity-[0.03] select-none pointer-events-none z-[-1]">
            404
          </h1>
        </div>

        {/* Typography Content */}
        <div className="space-y-6 max-w-2xl relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary-fixed text-primary font-label-caps text-label-caps uppercase tracking-widest mb-4">
            Ide Sedang Dimasak
          </div>
          <h2 className="font-display-xl text-headline-lg-mobile md:text-headline-lg tracking-tight text-on-surface">
            Halaman yang Anda cari belum berhasil diwujudkan.
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto">
            Mungkin ide ini masih dalam proses pengembangan atau berpindah ke dimensi lain. Jangan khawatir, tim kami sedang memvisualisasikannya.
          </p>
          {/* CTA Cluster */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton className="bg-primary text-white font-body-md px-10 py-4 rounded-xl flex items-center gap-2 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">home</span>
              <Link href="/">Kembali ke Beranda</Link>
            </MagneticButton>
            <Link
              href="/contact"
              className="font-body-md text-on-surface-variant hover:text-primary px-10 py-4 border border-glass-border rounded-xl transition-colors backdrop-blur-sm"
            >
              Hubungi Support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
