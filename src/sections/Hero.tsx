import { motion } from "motion/react";
import { site } from "../data/site";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.a
            href="#contacto"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink-700 backdrop-blur transition-colors hover:border-violet-500/40 hover:text-ink-900"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Disponibilidad inmediata en 2026
            <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display mt-6 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-900 sm:mt-7 sm:text-6xl md:text-7xl lg:text-[88px] lg:leading-[1.02]"
          >
            Software que la gente{" "}
            <span className="text-gradient sm:block">disfruta usar.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-ink-600 sm:mt-7 sm:text-lg md:text-xl"
          >
            Soy <span className="text-ink-900 font-medium">{site.name}</span>, ingeniero de software. Diseño y construyo
            <span className="text-violet-700 font-medium"> aplicaciones desktop</span>,
            <span className="text-cyan-700 font-medium"> sistemas web</span> y
            <span className="text-pink-600 font-medium"> apps móviles</span> con foco en performance, experiencia de usuario y código mantenible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-9 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#contacto"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(124,58,237,0.6)] transition-transform hover:scale-[1.02]"
            >
              <span className="relative z-10">Iniciar un proyecto</span>
              <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#proyectos"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-ink-900/10 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink-900 backdrop-blur transition-all hover:border-ink-900/20 hover:bg-white"
            >
              Ver proyectos
              <svg className="h-4 w-4 text-ink-500 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 grid w-full grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-900/8 bg-ink-900/5 backdrop-blur sm:mt-20 sm:grid-cols-4"
          >
            {site.stats.map((s) => (
              <div key={s.label} className="bg-white/80 px-4 py-5 text-center sm:px-6 sm:py-6">
                <dt className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl md:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ink-500 sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-400">
          Desliza
          <span className="relative h-8 w-[1px] overflow-hidden bg-ink-900/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-violet-500 to-transparent"
              animate={{ y: [-12, 32] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
