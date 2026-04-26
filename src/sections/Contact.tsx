import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeader } from "../components/SectionHeader";
import { site } from "../data/site";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(payload: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {};
  if (!payload.name.trim()) errors.name = "Por favor escribe tu nombre.";
  if (!payload.email.trim()) errors.email = "El correo electrónico es obligatorio.";
  else if (!emailRe.test(payload.email.trim()))
    errors.email = "Ingresa un correo válido (ej. nombre@empresa.com).";
  if (!payload.message.trim()) errors.message = "Cuéntanos brevemente sobre tu idea.";
  else if (payload.message.trim().length < 10)
    errors.message = "Por favor agrega un poco más de contexto (mín. 10 caracteres).";
  return errors;
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const clearFieldError = (name: FieldName) =>
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const errors = validate(payload);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      // Foco al primer campo con error
      const first = (Object.keys(errors) as FieldName[])[0];
      (e.currentTarget.elements.namedItem(first) as HTMLInputElement | null)?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "No se pudo enviar el mensaje.");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado.");
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-ink-900/8 shadow-[0_30px_80px_-30px_rgba(124,58,237,0.25)] sm:rounded-3xl">
          {/* Decorative bg — soft tinted */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-100 via-white to-cyan-100" />
          <div className="absolute inset-0 bg-grid bg-grid-fade opacity-50" />
          <motion.div
            aria-hidden
            className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-400/30 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative grid gap-10 p-6 sm:gap-12 sm:p-10 lg:grid-cols-5 lg:gap-16 lg:p-16">
            {/* Left — pitch */}
            <div className="lg:col-span-2">
              <SectionHeader
                eyebrow="Contacto"
                align="left"
                title={
                  <>
                    Hablenos <br />
                    <span className="text-gradient">de su próximo proyecto</span>
                  </>
                }
              />
              <p className="mt-6 text-[15px] leading-relaxed text-ink-600">
                Respondemos en menos de 12 horas. Agendamos una reunión de 30 minutos sin costo para definir alcance y siguientes pasos.
              </p>


              {/* Divisor */}
              <div className="my-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-ink-400">
                <span className="h-px flex-1 bg-ink-900/10" />      
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-ink-900/8 bg-white text-violet-600 shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink-500">Email</p>
                    <a href={`mailto:${site.email}`} className="text-ink-900 hover:text-violet-700">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-ink-900/8 bg-white text-cyan-600 shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink-500">Ubicación</p>
                    <p className="text-ink-900">{site.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-ink-900/8 bg-white text-pink-600 shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink-500">Disponibilidad</p>
                    <p className="text-ink-900">Disponibilidad inmediata en 2026</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <div className="glass relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:p-8">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="flex flex-col items-center py-12 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 220, damping: 16 }}
                        className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white shadow-[0_0_60px_rgba(6,182,212,0.45)]"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-7 w-7">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5 5L20 7" />
                        </svg>
                      </motion.div>
                      <h3 className="font-display mt-6 text-2xl font-semibold text-ink-900">
                        ¡Mensaje enviado!
                      </h3>
                      <p className="mt-2 max-w-sm text-sm text-ink-600">
                        Recibirás una respuesta en menos de 12 horas hábiles. Mientras tanto,
                        puedes revisar mis proyectos.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-6 rounded-lg border border-ink-900/10 bg-white px-4 py-2 text-sm text-ink-900 hover:bg-ink-900/5"
                      >
                        Enviar otro mensaje
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Su nombre" htmlFor="name" error={fieldErrors.name}>
                          <input
                            id="name"
                            name="name"
                            placeholder="María González"
                            aria-invalid={!!fieldErrors.name}
                            aria-describedby={fieldErrors.name ? "name-error" : undefined}
                            onInput={() => clearFieldError("name")}
                            className={inputClass(!!fieldErrors.name)}
                          />
                        </Field>
                        <Field label="Su email" htmlFor="email" error={fieldErrors.email}>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="maria@empresa.com"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={fieldErrors.email ? "email-error" : undefined}
                            onInput={() => clearFieldError("email")}
                            className={inputClass(!!fieldErrors.email)}
                          />
                        </Field>
                      </div>
                      <Field label="El nombre de su empresa (opcional)" htmlFor="company">
                        <input
                          id="company"
                          name="company"
                          placeholder="Acme, Inc."
                          className={inputClass(false)}
                        />
                      </Field>

                      <Field label="Cuéntanos sobre su idea" htmlFor="message" error={fieldErrors.message}>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          placeholder="Una breve descripción de su próximo proyecto…"
                          aria-invalid={!!fieldErrors.message}
                          aria-describedby={fieldErrors.message ? "message-error" : undefined}
                          onInput={() => clearFieldError("message")}
                          className={`${inputClass(!!fieldErrors.message)} resize-none`}
                        />
                      </Field>

                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(124,58,237,0.55)] transition-transform hover:scale-[1.01] disabled:opacity-70"
                      >
                        {status === "submitting" ? (
                          <>
                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
                              <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                            Enviando…
                          </>
                        ) : (
                          <>
                            Enviar mensaje
                            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                            </svg>
                          </>
                        )}
                      </button>

                      {status === "error" && errorMsg && (
                        <p
                          role="alert"
                          className="rounded-lg border border-rose-300/60 bg-rose-50 px-3.5 py-2.5 text-center text-xs font-medium text-rose-700"
                        >
                          {errorMsg}
                        </p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:ring-2 ${
    hasError
      ? "border-rose-400/70 focus:border-rose-500/70 focus:ring-rose-500/20"
      : "border-ink-900/10 focus:border-violet-500/60 focus:ring-violet-500/20"
  }`;

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em] text-ink-600">
        <span>{label}</span>
        <AnimatePresence>
          {error && (
            <motion.span
              key="err-label"
              initial={{ opacity: 0, x: 4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.15 }}
              className="font-sans text-[10px] tracking-normal normal-case text-rose-600"
            >
              requerido
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.span
            key="err"
            id={htmlFor ? `${htmlFor}-error` : undefined}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0">
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 8v4M12 16h.01" />
            </svg>
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
