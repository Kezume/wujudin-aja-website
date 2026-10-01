"use client";

import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";
import { useState } from "react";

const faqs = [
  {
    question: "Apa itu Wujudin?",
    answer: "Wujudin adalah Digital Product Studio yang fokus membantu startup dan korporasi untuk membangun identitas digital, pengembangan aplikasi, serta desain UI/UX kelas dunia. Kami mengubah ide abstrak menjadi produk nyata yang fungsional dan estetik."
  },
  {
    question: "Bagaimana proses pengerjaan proyek di Wujudin?",
    answer: "Kami menggunakan metodologi Agile yang dibagi menjadi 4 fase utama: Discovery & Strategy, High-Fidelity Design, Robust Development, dan Launch & Iteration. Setiap fase dilakukan dengan transparansi penuh kepada klien."
  },
  {
    question: "Apakah Wujudin menerima proyek skala kecil?",
    answer: "Tentu. Kami memiliki paket layanan yang fleksibel. Mulai dari audit desain UX untuk MVP hingga transformasi digital korporasi skala penuh. Kami percaya setiap ide besar berawal dari langkah kecil yang presisi."
  },
  {
    question: "Berapa lama rata-rata durasi pengerjaan proyek?",
    answer: "Durasi sangat bergantung pada kompleksitas. Proyek identitas visual biasanya memakan waktu 2-4 minggu, sementara pengembangan aplikasi mobile penuh bisa memakan waktu 3-6 bulan."
  },
  {
    question: "Bagaimana dengan hak cipta atas desain dan kode?",
    answer: "Sepenuhnya milik Anda. Setelah pelunasan, seluruh hak intelektual atas desain, aset visual, dan source code akan ditransfer secara hukum kepada pihak klien sebagai pemilik tunggal."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="relative mesh-gradient min-h-screen">
      {/* Hero Section */}
      <section className="pt-[180px] pb-section-padding-sm px-[32px] max-w-[1280px] mx-auto text-center">
        <ScrollReveal>
          <span className="inline-block px-4 py-1 mb-6 rounded-full bg-primary/10 text-primary font-label-caps text-label-caps">
            FAQS
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8">
            <TextReveal delay={100}>Pertanyaan yang Sering Diajukan.</TextReveal>
          </h1>
        </ScrollReveal>
        
        {/* Search Bar */}
        <ScrollReveal delay={200} className="max-w-2xl mx-auto relative mt-12 group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">search</span>
          </div>
          <input
            className="w-full pl-16 pr-8 py-6 rounded-full border border-glass-border bg-surface focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-body-lg font-body-lg shadow-sm"
            placeholder="Cari solusi atau topik..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </ScrollReveal>
      </section>

      {/* FAQ Content Grid */}
      <section className="pb-section-padding-lg px-[32px] max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Categories Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
          <ScrollReveal delay={100}>
            <nav className="flex flex-col gap-2">
              <button className="flex items-center gap-3 px-6 py-4 rounded-xl bg-primary text-on-primary font-bold transition-all shadow-md">
                <span className="material-symbols-outlined">dashboard</span>
                <span className="font-body-md">General</span>
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-xl text-on-surface-variant hover:bg-surface-container transition-all">
                <span className="material-symbols-outlined">design_services</span>
                <span className="font-body-md">Services</span>
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-xl text-on-surface-variant hover:bg-surface-container transition-all">
                <span className="material-symbols-outlined">payments</span>
                <span className="font-body-md">Pricing</span>
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-xl text-on-surface-variant hover:bg-surface-container transition-all">
                <span className="material-symbols-outlined">headset_mic</span>
                <span className="font-body-md">Support</span>
              </button>
            </nav>
            <div className="mt-12 p-8 rounded-lg bg-inverse-surface text-on-primary-fixed-variant space-y-4">
              <h4 className="font-headline-lg-mobile text-on-primary-fixed">Butuh Bantuan Lebih?</h4>
              <p className="text-on-surface-variant opacity-80 text-body-md">
                Kami siap membantu mewujudkan visi Anda. Tim kami akan merespons dalam 24 jam.
              </p>
              <a
                className="inline-flex items-center gap-2 text-primary-fixed-dim font-bold hover:gap-3 transition-all"
                href="#"
              >
                Hubungi Support <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </ScrollReveal>
        </aside>

        {/* Accordion Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* FAQ Category Title */}
          <ScrollReveal delay={200} className="mb-8">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Informasi Umum</h2>
            <p className="text-on-surface-variant text-body-lg mt-2">
              Semua yang perlu Anda ketahui tentang mulai bekerja sama dengan Wujudin.
            </p>
          </ScrollReveal>

          {/* Accordion Items */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <ScrollReveal delay={200 + index * 100} key={index} className="glass-card rounded-lg group transition-all duration-300 hover:shadow-lg">
                <button
                  className="w-full px-8 py-6 flex justify-between items-center text-left focus:outline-none"
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                >
                  <span className="font-body-lg text-body-lg font-semibold text-on-surface">
                    {faq.question}
                  </span>
                  <span className={`material-symbols-outlined transition-transform duration-300 text-primary ${activeIndex === index ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                <div
                  className={`px-8 overflow-hidden transition-all duration-300 ease-out ${
                    activeIndex === index ? "max-h-[500px] pb-6 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-on-surface-variant text-body-md leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </ScrollReveal>
            ))}
            {filteredFaqs.length === 0 && (
              <p className="text-on-surface-variant py-4">Tidak ada hasil yang ditemukan.</p>
            )}
          </div>

          {/* Still Curious Banner */}
          <ScrollReveal delay={500} className="mt-16 p-12 rounded-xl glass-card relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="relative z-10 text-center md:text-left">
              <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Masih punya pertanyaan lain?</h3>
              <p className="text-on-surface-variant text-body-lg">
                Jangan ragu untuk mengobrol santai dengan tim konsultan kami.
              </p>
            </div>
            <div className="relative z-10">
              <MagneticButton className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-body-lg shadow-xl hover:scale-105 transition-transform">
                Kirim Pertanyaan
              </MagneticButton>
            </div>
            {/* Atmospheric Glow */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent-purple/20 blur-[100px] rounded-full"></div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
