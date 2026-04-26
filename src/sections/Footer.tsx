import { site } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-ink-900/8 pt-10 pb-24 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4 4 12l4 8" />
                <path d="m16 4 4 8-4 8" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-medium text-ink-900">{site.name}</p>
              <p className="text-xs text-ink-500">© {year} · Diseñado y codificado a mano</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 text-sm">
            <a href={site.social.github} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-900/5 hover:text-ink-900" aria-label="GitHub">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.05c-3.34.72-4.04-1.6-4.04-1.6-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.24 1.83 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.46-1.34-5.46-5.94 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.54.11-3.21 0 0 1.01-.32 3.31 1.23a11.45 11.45 0 0 1 6.02 0c2.3-1.55 3.31-1.23 3.31-1.23.66 1.67.25 2.9.12 3.2.78.85 1.24 1.92 1.24 3.23 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3" /></svg>
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-900/5 hover:text-ink-900" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.59 0 4.26 2.36 4.26 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" /></svg>
            </a>
            <a href={site.social.x} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-900/5 hover:text-ink-900" aria-label="X">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.77-6.23L4.8 22H2l7-8L2 2h6.91l4.31 5.7L18.244 2zm-1.2 18h1.83L7.05 4H5.1l11.94 16z" /></svg>
            </a>
            <a href={`mailto:${site.email}`} className="rounded-lg p-2 text-ink-500 transition-colors hover:bg-ink-900/5 hover:text-ink-900" aria-label="Email">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            </a>
          </nav>
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
          Hecho con Amor · #jibleg
        </p>
      </div>
    </footer>
  );
}
