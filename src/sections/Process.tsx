import { motion } from "motion/react";
import { SectionHeader } from "../components/SectionHeader";
import { process } from "../data/site";

export function Process() {
  return (
    <section id="proceso" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="Proceso"
          title={
            <>
              Cómo <span className="text-gradient">trabajamos</span> juntos.
            </>
          }
          description="Un proceso transparente y predecible. Sin sorpresas: tú sabes en qué semana estamos y qué se entrega cuándo."
        />

        <div className="relative mt-12 sm:mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-violet-400/40 to-transparent lg:block" />

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative ${i % 2 === 1 ? "lg:translate-y-12" : ""}`}
              >
                <div className="glass relative overflow-hidden rounded-2xl p-6 sm:p-7">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-400/15 blur-3xl" />
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-display text-4xl font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(124,58,237,0.6)] sm:text-5xl md:text-6xl">
                      {p.step}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink-900 sm:text-xl md:text-2xl">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:mt-4 sm:text-[15px]">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
