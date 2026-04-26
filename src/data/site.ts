export const site = {
  name: "Israel BleGz",
  role: "Ingeniero de Software",
  tagline: "Construyo software que la gente disfruta usar.",
  description:
    "Diseño y desarrollo aplicaciones desktop, sistemas web y apps móviles con un enfoque práctico, experiencia de usuario y crecimiento sostenible.",
  email: "jibleg@gmail.com",
  location: "Tabasco, México",
  whatsapp: {
    display: "+52 993 117 3210",
    url: "https://wa.me/529931173210?text=Hola%20Israel%2C%20me%20gustar%C3%ADa%20platicar%20sobre%20un%20proyecto.",
  },
  social: {
    github: "https://github.com/jibleg",
    linkedin: "https://linkedin.com",
    x: "https://x.com/jibleg",
  },
  stats: [
    { value: "20+", label: "años de experiencia" },
    { value: "60+", label: "proyectos entregados" },
    { value: "20+", label: "industrias atendidas" },
    { value: "100%", label: "compromiso con calidad" },
  ],
};

export const services = [
  {
    id: "desktop",
    title: "Aplicaciones Desktop",
    short: "Software nativo y multiplataforma",
    description:
      "Aplicaciones de escritorio rápidas y confiables para macOS, Windows y Linux. Desde herramientas internas hasta software comercial, aplicaciones seguras y actualizaciones automáticas.",
    bullets: ["Electron · Tauri · .NET", "Auto-update y telemetría", "UI nativa & accesible"],
    icon: "desktop",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "web",
    title: "Sistemas Web",
    short: "Aplicaciones a la medida",
    description:
      "Plataformas SaaS, Dashboards, Portales webs y Aplicaciones de online - ecommerce listas para ser lanzadas al mercado.",
    bullets: ["React · Next.js · Node", "PostgreSQL · Redis · S3", "CI/CD & Cloud (AWS/GCP)"],
    icon: "web",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    id: "mobile",
    title: "Apps Móviles",
    short: "iOS, Android",
    description:
      "Aplicaciones móviles, Android y iOS. Notificaciones push, offline-first y sincronización en tiempo real.",
    bullets: ["React Native", "Push & Background Sync", "App Store + Play Store"],
    icon: "mobile",
    accent: "from-pink-500 to-rose-500",
  },
];

export const techStack = [
  { name: "TypeScript", category: "Lenguaje", icon: "logos:typescript-icon" },
  { name: "React", category: "Frontend", icon: "logos:react" },
  { name: "Next.js", category: "Frontend", icon: "logos:nextjs-icon" },
  { name: "Node.js", category: "Backend", icon: "logos:nodejs-icon" },
  { name: "DaisyUI", category: "UI", icon: "logos:daisyui" },
  { name: "Swift", category: "Mobile", icon: "logos:swift" },
  { name: "Kotlin", category: "Mobile", icon: "logos:kotlin-icon" },
  { name: "Flutter", category: "Mobile", icon: "logos:flutter" },
  { name: "PostgreSQL", category: "Base de datos", icon: "logos:postgresql" },
  { name: "MS SQL", category: "Base de datos", icon: "devicon:microsoftsqlserver" },
  { name: "MySQL", category: "Base de datos", icon: "logos:mysql-icon" },
  { name: "Oracle", category: "Base de datos", icon: "logos:oracle" },
  { name: "AWS", category: "Cloud", icon: "logos:aws" },
  { name: "Docker", category: "DevOps", icon: "logos:docker-icon" },
  { name: "DigitalOcean", category: "Cloud", icon: "logos:digital-ocean" },
  { name: "Tailwind CSS", category: "UI", icon: "logos:tailwindcss-icon" },
  { name: "Figma", category: "Diseño", icon: "logos:figma" },
  { name: "Android", category: "Sistema operativo", icon: "logos:android-icon" },
  { name: "Windows", category: "Sistema operativo", icon: "devicon:windows11" },
  { name: "iOS", category: "Sistema operativo", icon: "logos:ios" },
  { name: "Linux", category: "Sistema operativo", icon: "logos:linux-tux" },
  { name: "Mac OS", category: "Sistema operativo", icon: "logos:apple" },
];

import dashboardAsistencia from "../assets/proyectos/dashboard-control-asistencia.png";
import dashboardSGC from "../assets/proyectos/dashboard-sgc.png";
import encuestaCiem from "../assets/proyectos/encuesta-ciem.png";
import encuestaUnilabor from "../assets/proyectos/encuesta-unilabor.png";

export const projects = [
  { 
    title: "Control de Asistencia",
    category: "Sistema Web · Industria Farmacéutica",
    description:
      "Dashboard administrativo para registrar y supervisar la asistencia del personal en tiempo real, con métricas de cumplimiento, distribución de estatus y reportes diarios.",
    tags: ["React", "Node.js", "PostgreSQL"],
    accent: "from-emerald-500 to-violet-500",
    image: dashboardAsistencia,
    objectPosition: "top",
  },
  {
    title: "Encuesta de Satisfacción · CIEM",
    category: "Sistema Web · Salud · Radiología",
    description:
      "Plataforma de encuestas de satisfacción para CIEM Radiólogos. Recolecta la opinión de pacientes con un flujo limpio, accesible y optimizado para móvil.",
    tags: ["Next.js", "Tailwind", "PostgreSQL"],
    accent: "from-teal-500 to-emerald-500",
    image: encuestaCiem,
    objectPosition: "center",
  },
  {
    title: "Gestor Documental · SGC",
    category: "Sistema Web · Sistema de Gestión de Calidad",
    description:
      "Administrador de documentos vigentes, inactivos y derogados con filtros avanzados, control de vencimientos y bitácora de publicación para auditorías.",
    tags: ["React", "Node.js", "S3"],
    accent: "from-blue-500 to-indigo-600",
    image: dashboardSGC,
    objectPosition: "top",
  },
  {
    title: "Encuesta UNILABOR",
    category: "Sistema Web · Laboratorio Clínico",
    description:
      "Encuesta de calidad para la Unidad de Laboratorio Clínico y Biología Molecular. Captura percepción de pacientes sobre servicio, atención y comunicación.",
    tags: ["React", "Express", "MongoDB"],
    accent: "from-slate-700 to-blue-700",
    image: encuestaUnilabor,
    objectPosition: "top",
  },
];

export const process = [
  {
    step: "01",
    title: "Descubrimiento",
    description:
      "Entiendo tu negocio, usuarios y restricciones. Definimos alcance, métricas de éxito y arquitectura inicial.",
  },
  {
    step: "02",
    title: "Diseño & Prototipo",
    description:
      "Wireframes, prototipos navegables y validación temprana con usuarios reales antes de escribir una línea de código.",
  },
  {
    step: "03",
    title: "Desarrollo Iterativo",
    description:
      "Sprints semanales con entregas continuas. Pruebas, code review y observabilidad desde el día uno.",
  },
  {
    step: "04",
    title: "Lanzamiento & Soporte",
    description:
      "Despliegue en producción, monitoreo, capacitación al equipo y soporte continuo para evolucionar el producto.",
  },
];
