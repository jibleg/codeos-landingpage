import { motion } from "motion/react";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceIcon } from "../components/ServiceIcon";
import { services } from "../data/site";

export function Services() {
  return (
    <section id="servicios" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="Servicios"
          title={
            <>
              Una mente, <span className="text-gradient-warm">tres plataformas</span>.
            </>
          }
          description="De la idea al producto: te acompaño desde la idea hasta el lanzamiento, en las plataformas donde viven tus usuarios."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:mt-16 sm:gap-6 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass glass-hover group relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
            >
              <div
                className={`absolute -top-24 -right-20 h-64 w-64 rounded-full bg-gradient-to-br ${service.accent} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35`}
              />

              <div className={`relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-lg`}>
                <ServiceIcon name={service.icon as "desktop" | "web" | "mobile"} className="h-6 w-6" />
              </div>

              <h3 className="font-display relative mt-6 text-2xl font-semibold tracking-tight text-ink-900">
                {service.title}
              </h3>
              <p className="relative mt-1 text-sm font-medium text-violet-700">
                {service.short}
              </p>
              <p className="relative mt-4 text-[15px] leading-relaxed text-ink-600">
                {service.description}
              </p>

              <ul className="relative mt-6 space-y-2 border-t border-ink-900/8 pt-5">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <svg className="h-4 w-4 text-violet-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
                    </svg>
                    <span className="font-mono text-[13px]">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
