import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#Herramientas", label: "Herramientas" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

const sectionIds = links.map((l) => l.href.slice(1));

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  const idsKey = ids.join(",");

  useEffect(() => {
    const currentIds = idsKey.split(",").filter(Boolean);
    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = "";
        let bestRatio = 0;
        for (const [id, ratio] of visibility) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActive(bestRatio > 0 ? bestId : "");
      },
      {
        // La sección se marca activa cuando entra en el primer ~40% del viewport
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.2, 0.5, 0.8, 1],
      }
    );

    const elements = currentIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [idsKey]);

  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          className={`relative flex items-center justify-between rounded-2xl border px-3 py-2.5 transition-all duration-500 sm:px-5 sm:py-3 ${
            scrolled
              ? "glass border-ink-900/8 shadow-[0_20px_60px_-25px_rgba(124,58,237,0.25)]"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4 4 12l4 8" />
                <path d="m16 4 4 8-4 8" />
              </svg>
              <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-ink-900 sm:text-lg">
              codeos<span className="text-violet-600">.</span>mx
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const id = l.href.slice(1);
              const isActive = active === id;
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex items-center rounded-lg px-3.5 py-2 text-sm transition-colors ${
                      isActive
                        ? "text-ink-900"
                        : "text-ink-600 hover:bg-ink-900/5 hover:text-ink-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-violet-500/12 to-cyan-500/12 ring-1 ring-violet-500/20"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 font-medium">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#contacto"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-transform hover:scale-[1.02]"
            >
              <span className="relative z-10">Hablemos</span>
              <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="grid h-10 w-10 place-items-center rounded-lg border border-ink-900/10 bg-white/60 text-ink-800 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {links.map((l) => {
                const id = l.href.slice(1);
                const isActive = active === id;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-violet-500/10 text-ink-900 ring-1 ring-violet-500/20"
                        : "text-ink-700 hover:bg-ink-900/5 hover:text-ink-900"
                    }`}
                  >
                    <span className="font-medium">{l.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(124,58,237,0.6)]" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 px-3 py-2.5 text-center text-sm font-medium text-white"
              >
                Hablemos
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
