"use client";

import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import TextReveal from "@/components/TextReveal";
import { useState } from "react";

const categories = ["Semua", "Web", "Mobile", "UI/UX", "AI", "Dashboard"];

const projects = [
  {
    id: 1,
    title: "Lumina SaaS Platform",
    category: "Web",
    tags: "Web Platform",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3]"
  },
  {
    id: 2,
    title: "Pulse Health",
    category: "Mobile",
    tags: "Mobile App",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
    colSpan: "md:col-span-5",
    aspect: "aspect-[1/1]"
  },
  {
    id: 3,
    title: "Kinetica AI Engine",
    category: "AI",
    tags: "Fintech Dashboard",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop",
    colSpan: "md:col-span-12",
    aspect: "aspect-[21/9]",
    extraTags: ["AI MODELING", "DATA VIZ"]
  },
  {
    id: 4,
    title: "Aurelius Store",
    category: "Web",
    tags: "Retail Experience",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    colSpan: "md:col-span-6",
    aspect: "aspect-[1/1]"
  },
  {
    id: 5,
    title: "Flow Work",
    category: "UI/UX",
    tags: "SaaS UI/UX",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    colSpan: "md:col-span-6",
    aspect: "aspect-[1/1]"
  }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredProjects = activeCategory === "Semua" 
    ? projects 
    : projects.filter(p => p.category === activeCategory || p.tags.includes(activeCategory));

  return (
    <main className="mesh-gradient min-h-screen">
      {/* Hero Section */}
      <section className="pt-section-padding-lg pb-section-padding-sm px-[32px] max-w-[1280px] mx-auto text-center relative overflow-hidden">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-accent-purple opacity-10 blur-[100px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 -right-20 w-80 h-80 bg-primary opacity-5 blur-[100px] rounded-full -z-10"></div>
        <ScrollReveal>
          <span className="inline-block font-label-caps text-label-caps text-primary border border-primary/20 bg-primary/5 px-4 py-2 rounded-full mb-8">
            OUR SHOWCASE
          </span>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-6 max-w-4xl mx-auto">
            <TextReveal delay={100}>Portofolio Produk Digital Berkualitas.</TextReveal>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto opacity-80">
            Dari konsep abstrak menjadi ekosistem digital yang fungsional. Kami membantu brand masa depan tumbuh melalui desain presisi dan teknologi mutakhir.
          </p>
        </ScrollReveal>
      </section>

      {/* Category Filter */}
      <section className="px-[32px] mb-12">
        <ScrollReveal delay={100} className="max-w-[1280px] mx-auto flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full font-body-md border transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white border-primary"
                  : "border-glass-border glass-card hover:bg-surface-container text-on-surface"
              }`}
            >
              {cat}
            </button>
          ))}
        </ScrollReveal>
      </section>

      {/* Portfolio Grid */}
      <section className="px-[32px] pb-section-padding-lg max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal 
              key={project.id} 
              delay={index * 100} 
              className={`${project.colSpan} group relative overflow-hidden rounded-lg bg-surface border border-glass-border`}
            >
              <div className={`${project.aspect} w-full overflow-hidden`}>
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={project.title}
                  src={project.image}
                />
              </div>
              <div className="absolute inset-0 bg-primary/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white text-center p-8">
                <span className="font-label-caps text-label-caps mb-4 opacity-80 uppercase tracking-widest">
                  {project.category}
                </span>
                <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-6">{project.title}</h3>
                <a
                  className="flex items-center gap-2 font-body-md border-b-2 border-white pb-1 hover:gap-4 transition-all"
                  href="#"
                >
                  Lihat Detail <span className="material-symbols-outlined">arrow_forward</span>
                </a>
              </div>
              <div className="p-6 md:p-8 flex justify-between items-center bg-white relative z-10">
                <div>
                  <h4 className="font-body-lg font-bold text-on-surface">{project.title}</h4>
                  <p className="font-body-md text-on-surface-variant opacity-70">{project.tags}</p>
                </div>
                {project.extraTags ? (
                  <div className="flex flex-wrap gap-2 md:gap-4">
                    {project.extraTags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-surface-container rounded-full text-[10px] md:text-label-caps whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="material-symbols-outlined text-primary">north_east</span>
                )}
              </div>
            </ScrollReveal>
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-12 text-center py-20 text-on-surface-variant">
              Belum ada portofolio untuk kategori ini.
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-[160px] px-[32px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none mesh-gradient"></div>
        <ScrollReveal className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl">
            <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg mb-6">
              Punya ide besar yang ingin diwujudkan?
            </h2>
            <p className="font-body-lg text-primary-fixed opacity-80">
              Mari berkolaborasi membangun produk digital yang tidak hanya terlihat indah, tapi juga memberikan dampak nyata bagi bisnis Anda.
            </p>
          </div>
          <MagneticButton className="bg-white text-primary px-12 py-5 rounded-full font-body-md font-bold text-body-lg shadow-2xl flex items-center gap-3">
            Mulai Proyek <span className="material-symbols-outlined">rocket_launch</span>
          </MagneticButton>
        </ScrollReveal>
      </section>
    </main>
  );
}
