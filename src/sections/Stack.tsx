import { motion } from "motion/react";
import { SectionHeader } from "../components/SectionHeader";
import { techStack } from "../data/site";

const row1 = techStack.slice(0, 8);
const row2 = techStack.slice(8);

function Marquee({ items, reverse = false }: { items: typeof techStack; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex gap-3 py-1"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((t, i) => (
          <div
            key={`${t.name}-${i}`}
            className="glass flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-ink-900/8 bg-white shadow-sm">
              <img
                src={`https://api.iconify.design/${t.icon}.svg`}
                alt={t.name}
                loading="lazy"
                className="object-contain"
                style={{ height: 18, width: 18 }}
              />
            </span>
            <span className="text-sm font-medium text-ink-900">{t.name}</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-400">
              {t.category}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Stack() {
  return (
    <section id="Herramientas" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          eyebrow="Stack"
          title={
            <>
              Herramientas que crecen <br className="hidden sm:block" />
              <span className="text-gradient">contigo</span>.
            </>
          }
          description="Tecnologías comprobadas, modernas y mantenibles para crear aplicaciones con una experiencia de usuario excepcional."
        />

        <div className="mt-14 flex flex-col gap-4">
          <Marquee items={row1} />
          <Marquee items={row2} reverse />
        </div>
      </div>
    </section>
  );
}
