import { motion } from "motion/react";
import { SectionHeader } from "../components/SectionHeader";
import { projects } from "../data/site";

export function Projects() {
  return (
    <section id="proyectos" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="Proyectos"
          title={
            <>
              Proyectos <span className="text-gradient-warm">recientes</span>.
            </>
          }
          description="Una selección de productos en los que he colaborado: del MVP a la operación a escala."
        />

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contacto"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass glass-hover group relative block overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ink-900/8">
                {/* Soft tinted backdrop */}
                <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-15`} />

                {/* Project screenshot */}
                <motion.img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: p.objectPosition }}
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 140, damping: 18 }}
                />

                {/* Subtle inner shadow / vignette for depth */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/15 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/30" />
              </div>

              <div className="relative p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
                  {p.category}
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-ink-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{p.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-ink-900/10 bg-ink-900/5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-700"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-violet-700 transition-transform group-hover:translate-x-0.5">
                    Ver caso
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
