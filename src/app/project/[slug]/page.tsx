import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  // We can use the slug here later for dynamic fetching (e.g. from a CMS)
  // For now, we are rendering the static structure of the Luminance SaaS Platform project

  return (
    <main className="relative">
      <div className="noise-overlay fixed inset-0 z-50"></div>
      
      {/* Project Hero */}
      <header className="relative w-full pt-32 pb-[80px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary mb-4 block">
              Case Study / 2024
            </span>
            <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl">Luminance SaaS Platform</h1>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 border-l-2 md:border-l-0 md:border-r-2 border-primary-container pl-6 md:pl-0 md:pr-6 h-fit">
            <p className="font-label-caps text-label-caps text-on-surface-variant">INDUSTRY</p>
            <p className="font-body-lg text-body-lg font-semibold">Fintech & Data Analytics</p>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={200} className="relative w-full h-[614px] md:h-[819px] rounded-xl overflow-hidden shadow-xl">
          <img
            className="w-full h-full object-cover"
            alt="Dashboard design for a fintech application"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpnLxZBWR6rW-aF-wJWBOhCBSrqyo0nTMdWce3SGwEVMLcxY_7Y1othd9Nb3Ec9f8v2bWZWFrsAHVHNWTk-Af_d-47MzVpv7kDsl3IWJDr-MqhH_bmD8m4jx6qaR-K_khGexy4kwvYTWeDG2pJB6i6tObxrj0klTHTQnlGiij60UCJZLiA5zxq9A-kY7tRaw9eymY4LqSb1isMbjkcA2RskW9DungLkfu202GBar3hV33nUbc8TzaX=w2048"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        </ScrollReveal>
      </header>

      {/* Overview Section */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="asymmetric-grid gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
              The Vision & Narrative
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-12">
            <div className="space-y-6">
              <p className="font-label-caps text-label-caps text-primary">PROBLEM</p>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                Traditional financial dashboards were cluttered, reactive, and lacked intuitive data
                hierarchy. Users were overwhelmed by raw numbers without meaningful context. The challenge
                was to transform complex data streams into a serene, actionable editorial experience that
                empowers decision-makers.
              </p>
            </div>
            <div className="space-y-6">
              <p className="font-label-caps text-label-caps text-primary">SOLUTION</p>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                We architected a "Focus-First" interface using glassmorphic layering to separate primary
                actions from secondary data. By implementing high-contrast visual tokens and a proprietary
                fluid grid system, Luminance became a platform that breathes, guiding the user through their
                financial health with effortless precision.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Research & Strategy (Editorial Blocks) */}
      <section className="bg-surface-container-low py-[160px] relative overflow-hidden">
        <div className="section-glow absolute top-0 right-0 w-[500px] h-[500px] bg-accent-purple rounded-full"></div>
        <div className="px-[32px] max-w-[1280px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-[32px] items-center mb-[80px]">
            <ScrollReveal className="w-full md:w-1/2 order-2 md:order-1">
              <div className="p-8 md:p-12 bg-surface rounded-lg shadow-sm border border-glass-border">
                <span className="font-label-caps text-label-caps text-secondary mb-4 block">01 / USER RESEARCH</span>
                <h3 className="font-headline-lg text-headline-lg-mobile mb-6">Empathy Mapping</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Through exhaustive stakeholder interviews and heat-map analysis of existing legacy
                  tools, we identified 42 friction points. We synthesized these into three core personas,
                  focusing on the "Time-Poor Executive" as our primary design anchor.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-primary">
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="font-body-md font-medium">Reduced cognitive load by 40%</span>
                  </div>
                  <div className="flex items-center gap-4 text-primary">
                    <span className="material-symbols-outlined">check_circle</span>
                    <span className="font-body-md font-medium">Mapped 12 critical user journeys</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="w-full md:w-1/2 h-[500px] rounded-lg overflow-hidden order-1 md:order-2">
              <img
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                alt="UX research artifacts"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABeo_CdwIFa2D3X-UM1j55m-fEzneuclq2pOIptEpvHvxklrJ5Sa9tc4Ujxr3lKMEcLviZEz72WtgsDsQcDW4d-6f2Ce-ZBDZ6uvHYorrBnZ8n9lrjHllm0sYrKAS8PDvAVU4yEa709GUk6LzoURQ6-sj02md0Qw3tnqBjQuoVI2PnmzCl_cg4TIYDfDpibNYzJ4LRpMrNIGqC-6J87LkHBXl_2-wnCdAJAHrVpBBVVojS5dI0uBFr=w2048"
              />
            </ScrollReveal>
          </div>
          <div className="flex flex-col md:flex-row-reverse gap-[32px] items-center">
            <ScrollReveal className="w-full md:w-1/2 order-2 md:order-1">
              <div className="p-8 md:p-12 bg-surface rounded-lg shadow-sm border border-glass-border">
                <span className="font-label-caps text-label-caps text-secondary mb-4 block">02 / STRATEGY</span>
                <h3 className="font-headline-lg text-headline-lg-mobile mb-6">Information Architecture</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  We moved away from nested menus towards a flat, contextual navigation model. This
                  architecture ensures that any deep-level insight is no more than two clicks away,
                  leveraging "Dynamic Search" as the secondary navigation anchor.
                </p>
                <button className="flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all">
                  View Sitemap <span className="material-symbols-outlined">trending_flat</span>
                </button>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="w-full md:w-1/2 h-[500px] rounded-lg overflow-hidden order-1 md:order-2">
              <img
                className="w-full h-full object-cover"
                alt="Information architecture diagram"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqoNqVKpqcQiBYfVNYQsq8Rnsu24M3POGjHF9b7UvvNLGgfi6u5NDZtTrCbMjOiXIVsWxs5DHkFPonWRMP9kk1qXC91WeZSyjUUzKjp2_8hMsVTGg-tROTL2uppe6-4jbsaa2lNYYvONYGtfFtsJeWgPGOx1IvHQxJYNscmAlHuAgl8Et3Fd1XsLXWfWjhTyP50B9rAn7R6h18yKyjeajLzW3Rd7T2wsw0PmxJntBbXhu3CcOd_eDT=w2048"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* UI/UX Preview (Masonry-inspired) */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto">
        <ScrollReveal className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-4">The Interface Anatomy</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            A harmonious blend of data precision and editorial elegance.
          </p>
        </ScrollReveal>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <ScrollReveal delay={100} className="break-inside-avoid rounded-lg overflow-hidden border border-glass-border shadow-sm group">
            <img
              className="w-full group-hover:scale-105 transition-transform duration-500"
              alt="UI screen 1"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJvBpdgM-HF-PQFT676RpWGklK4LHM02rBRjafWJZkKd-0UdmhN3lHuwmA_UxK93bLDOASGp6mrPtJNl9vIGRLtrhkdOD77O_ZzbXQRmdzgNJuoh2IljNqFWPuK5ApNBzWmoMECK4knNNoLzp5dCnPh4UCkN8yeCsuuXwS0Hud4SfLCm57ZUHnBUseIyxNUtUAT5jKPmY8X7Vx3_1eOzKYfgMk8E56hLXFlEQb86h26jkVaNPVNTs9=w2048"
            />
          </ScrollReveal>
          <ScrollReveal delay={200} className="break-inside-avoid rounded-lg overflow-hidden border border-glass-border shadow-sm group">
            <img
              className="w-full group-hover:scale-105 transition-transform duration-500"
              alt="UI screen 2"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjNFFo0fW5h3V4l27MYhFV8AxKusdhOc3sbb5sfXtevEZ6T6Xn12F4g7NsmZN2qn6BOeSQSHpNGjtRyZ0e1XxEcQ9iqD17dFMOGAB4WZI6633Y1pLK2AesZR0b_TkY9wjk17DeRiUBwYg_dwh80xJ8ObSD_KPBX_4TkgMTQLnrkfGzsRXXfydEDNAipe19pSHvKyC8IKYXINOeT30OHc_AB1mFRiVunt31rfxoY9Y7XGtO641nm1HR=w2048"
            />
          </ScrollReveal>
          <ScrollReveal delay={300} className="break-inside-avoid rounded-lg overflow-hidden border border-glass-border shadow-sm group">
            <img
              className="w-full group-hover:scale-105 transition-transform duration-500"
              alt="UI screen 3"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVLRug5dS2WCFgtggZygY0ENwYay40eKhiDxh_SBJAMulANCzp7XeepC6H8trwjhOuK1-xWXnJJv2BEvOTk1Y307QbQH5EKsHoRPDs2a7Q8oe1yr6rZNMrn5otKllloW7bFjXZjSH2WYtAltw5_EMugPCU9NnDkPxY9RSTGnx2nKckBMaDiA_M6AX_pHwY2WnaWQFofUrGJpehL5zP4eTOSYT0l5Lv0ElrrZhp4dTsjTx__itrWHCt=w2048"
            />
          </ScrollReveal>
          <ScrollReveal delay={400} className="break-inside-avoid rounded-lg overflow-hidden border border-glass-border shadow-sm group">
            <img
              className="w-full group-hover:scale-105 transition-transform duration-500"
              alt="UI screen 4"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyo8l85Lz842BcxIedMxIaqT2AMWhbcIOYW_MHf4SKs1yfx5OzEarv3qo_abyOuN21yuO6g6IPUHYUEmLYUTJ-qUAfdfQlt-xeEa9P-QxQWJ9xHWqeHwZze8td4rP0NyhSWAT8nNnolRZzLLjRMIOlHZbkxaOFRYpFcs7DPpA0nkpZZkRfoOSuHgGuJQ_9NNkVOLbYylsEnO8yIGwS_GYftrXaNn2n2oMmN_qZ_3_XpzIXXsMe2cdv=w2048"
            />
          </ScrollReveal>
          <ScrollReveal delay={500} className="break-inside-avoid rounded-lg overflow-hidden border border-glass-border shadow-sm group">
            <img
              className="w-full group-hover:scale-105 transition-transform duration-500"
              alt="UI screen 5"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcN3_m4AAtNICxRyPDooVWfSHP129yMUIVi71fjriPhfIlU39cYzHYrhFR-V-_4t5zoirelMZcnn9OBNBRy2It54i9DCBt8Al3LpeQoSBjLnmjizflYoZPGBt7Q8g3QGCtL6ni6RaQh1-SE2jGGM9KAMoFop3IWrjUDEVmWjh7qh8GAJKMuLYOcV88-Ve1r2ZncrV4MUOdgoMGwtY1yi6TaFOb8XkYvktOQxUtPIa-UCTAO079ZRfv=w2048"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Development Section */}
      <section className="bg-inverse-surface text-surface py-[160px] px-[32px] relative overflow-hidden">
        <div className="section-glow absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary rounded-full opacity-10"></div>
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-16 items-center">
          <ScrollReveal className="w-full md:w-1/2">
            <h2 className="font-headline-lg text-headline-lg mb-8">Forged with Precision</h2>
            <p className="font-body-lg text-body-lg text-surface-variant mb-12">
              Beyond aesthetics, the platform is built on a scalable, modular architecture designed for
              high-performance data processing. We implemented a headless CMS and a robust component library
              in React to ensure long-term maintainability.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">terminal</span>
                </div>
                <span className="font-label-caps text-label-caps opacity-60">TypeScript</span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">animation</span>
                </div>
                <span className="font-label-caps text-label-caps opacity-60">Framer Motion</span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">storage</span>
                </div>
                <span className="font-label-caps text-label-caps opacity-60">Next.js</span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-full bg-surface/5 border border-surface/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <span className="material-symbols-outlined text-3xl">cloud</span>
                </div>
                <span className="font-label-caps text-label-caps opacity-60">Vercel</span>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="w-full md:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                className="w-full h-auto"
                alt="Code displayed on a monitor"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBREOW6USwcZCQGyQR3l5wKazlb4-F6QbyXbfEK5w5cjO6_DuWlPSvimK8LAI4ZIgUQ9jdA3zuR8-ltZ4uOQMmePQzQcpKnElopZcOYL1LI2HMvPCtazDFkcoeyQ4FskFHi1yw6UHK9bKVP5qtbsw_Y1kkkHuBpsXJ8CzDIGy7qhxdQhzDHYS-DaJFgPK0MxVOZoryWmqKSlk0gWJxQ4JGTCN3LVQKk9WIhRFRr6L0-GlaxPnrvznhs=w2048"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Outcome Metrics */}
      <section className="py-[160px] px-[32px] max-w-[1280px] mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-16">The Impact</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <ScrollReveal delay={100} className="p-12 bg-surface-container rounded-lg border border-glass-border">
            <p className="font-display-xl text-display-xl-mobile text-primary mb-2">320%</p>
            <p className="font-label-caps text-label-caps text-secondary mb-4 uppercase">User Retention</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Significant increase in monthly active users due to enhanced usability.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200} className="p-12 bg-surface-container rounded-lg border border-glass-border">
            <p className="font-display-xl text-display-xl-mobile text-primary mb-2">0.8s</p>
            <p className="font-label-caps text-label-caps text-secondary mb-4 uppercase">Average Load Time</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Optimized assets and server-side rendering for instant response.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300} className="p-12 bg-surface-container rounded-lg border border-glass-border">
            <p className="font-display-xl text-display-xl-mobile text-primary mb-2">15+</p>
            <p className="font-label-caps text-label-caps text-secondary mb-4 uppercase">New Modules</p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              A scalable design system that allowed rapid expansion of features.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-[160px] px-[32px] bg-surface-container-highest">
        <div className="max-w-[1280px] mx-auto">
          <ScrollReveal className="flex justify-between items-end mb-12">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">Explore More Work</h2>
            <Link className="hidden md:flex items-center gap-2 font-semibold text-primary" href="/portofolio">
              All Projects <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
            <ScrollReveal delay={100}>
              <Link className="group block overflow-hidden rounded-xl bg-surface shadow-sm border border-glass-border" href="#">
                <div className="h-64 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt="Aura Home Ecosystem"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL5ztixNKIEcT4G_BP5hEb1TxsIQ8cv5b41Ks24i-aClX1tuqJ6I6Nkbhb2VeIu9eKmay5JjqjBPGdIQXIj4sMJHg6e6P9-R2YWNrTjh8Z8v_lzlvWxKrYpKnErdBPfXwc-JkLpwZU93cSEJZym7oiMyKlqQF_2ILjZJqQ7Ey_lTdMAMvB8Nrkki7gVGhZSQeDX8NsHa4JJ8y9O6q5TEBGNMBOlwLYhHWAXCJIrpX0amM4sA_Q4yJV=w2048"
                  />
                </div>
                <div className="p-8">
                  <span className="font-label-caps text-label-caps text-primary mb-2 block">IoT & Smart Home</span>
                  <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Aura Home Ecosystem</h3>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">trending_flat</span>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <Link className="group block overflow-hidden rounded-xl bg-surface shadow-sm border border-glass-border" href="#">
                <div className="h-64 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt="Vogue Digital Flagship"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDMwsw8YrzL3WIdCc4sSS-hZgRG0_MbeKqplbKEXArgtvc9cDUZAWuuuemtW6VToHIxc7YSIBYwlDj97A-2JTOwJJAWJcOtfRjMOYOhvcSstjO4rdxNoWuNlCBqS52Yv8xVH3SVhpE4SPSSKpP6G8X5z-6tPGdi47ZiDxIkufUsuvs6gP5lk8P04cTlUYAd9nayUP6CLQBtBClFS3HzbwaPP7E0vEcNpdRqafYnaNurj8u9xieaaci=w2048"
                  />
                </div>
                <div className="p-8">
                  <span className="font-label-caps text-label-caps text-primary mb-2 block">E-commerce & Fashion</span>
                  <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Vogue Digital Flagship</h3>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">trending_flat</span>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
