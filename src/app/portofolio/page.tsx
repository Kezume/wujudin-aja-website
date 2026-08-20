"use client";

import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";

const categories = ["Semua", "Web", "Mobile", "UI/UX", "AI", "Dashboard"];

const projects = [
  {
    id: 1,
    title: "Lumina SaaS Platform",
    category: "Web",
    tags: "Web Platform",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcVP8dEEfbkKbFmUFX00gCsUGx--Sfa7WfsvMOgZbsi5mbgVwoQmUT1tmPfuhCYMxbNI10qZrmNxxc_61_ddRDx_zmb7SuOTG5Q3MeG0ddY7ZTvtK0fFt_b_MRfPHulV4w2sAWK9lOqskc6mEEZlsfspUfYhVaRhspiRiqbiv5hK04ZlaKYAQ07Ckv_h_wiuWt2lZHe_REzHNsP6MP6blXAI4-0npQBolr55AOMkODK-sREz0obAXx",
    colSpan: "md:col-span-7",
    aspect: "aspect-[4/3]"
  },
  {
    id: 2,
    title: "Pulse Health",
    category: "Mobile",
    tags: "Mobile App",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHWvRy3yebGGT18qt7NQXWnX8FJW_EYDkCOxCpqFx8ckIOC2gFQ9e4t0Us7m6PnZOO-C4Ae0Ev3zzTA5BDrsdnvYgqO_jsegsk2zwdfJXKdnTMx9OV52dDaoBR-DnJgIuoHnaU4-lV_v80VCP4tVe8z_drITdzzkmqGj9GuDFRRmH58trcwH4YvZRPqHdBiVf5QtzJYU1x_fwTf9Ta-vM5mPk_o8fmIch0_sbexmblqVCjQdyQKdGD",
    colSpan: "md:col-span-5",
    aspect: "aspect-[1/1]"
  },
  {
    id: 3,
    title: "Kinetica AI Engine",
    category: "AI",
    tags: "Fintech Dashboard",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlP8d9e5_8c3BafdOHenf6UpXwCfOeC8S_AqSnP5RLjY84pp1LboG1X8ixdLhGnI0fbANOqcnqsBkALtWKG1-6R9q964lE806_eQJm7lpLR-zVZzG9unxn66Emyr4Gdiaz9inAim1YVACCtRL4w2Ok9uUURvwdTXdBrQ-oa7lcmP1OwP4GJzpYNUA_cYjB12zSDMQNRM8Y5VF8JaHD5yvyTjw1ESch9tt8JavIaKCPVRcqPiUT18SV",
    colSpan: "md:col-span-12",
    aspect: "aspect-[21/9]",
    extraTags: ["AI MODELING", "DATA VIZ"]
  },
  {
    id: 4,
    title: "Aurelius Store",
    category: "Web",
    tags: "Retail Experience",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYR1JLRxMIp4MkFMVYBEiaA6bWf9-fXyP5EnPhBhU8bDxEBBGH6w5C_0A28vNEMl3rydKB2AcJytbJGOf-5zXkCQQmbx3l00Hwy9ro1JXKSfxl0N7a8XAdx7PTsV5_oECcqUAjEu7KVlRLyP75Ud6eoeA0C4naH8s8cMrGTT6pMxiTdMcJhKMX61RCOrVaFNCPo82rKqKqn5JjeGiG3fR0USDoQ3dDGkHJxnJzTfyAAWoHr5dHP-09",
    colSpan: "md:col-span-6",
    aspect: "aspect-[1/1]"
  },
  {
    id: 5,
    title: "Flow Work",
    category: "UI/UX",
    tags: "SaaS UI/UX",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8-FYtwFYV5PO-mnQEgrsguMaIJ85M7_UxutTGWzP4u0BvKrH5ihMvyD-cnAjcyPHfGWAG7wS_Fa2OiqKL5pyuUsefAXGk8n1BNbnQlOY900zTYVTd4rqJflaI6mMNRbaOiGm2WynzuElcshq9voAkfPo1ZCHvLUU9WYDWdz9i6irlNnd8A-xrr9SzhniRVZ85V0LjFofD7jjxqhjMSnpLOctzA_FKuMav9vy4AyaiJjKC9qM8UILu",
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
            Portofolio Produk Digital <span className="text-primary italic">Berkualitas.</span>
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
                  <div className="flex gap-4">
                    {project.extraTags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-surface-container rounded-full text-label-caps">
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
