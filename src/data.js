/**
 * Central configuration and bilingual content for Preto's Link Hub.
 * Edit links, projects, or technologies here without touching markup or styles.
 */
export const SITE_DATA = {
  profile: {
    alias: "Preto",
    handle: "@preto18",
    avatar: "./assets/avatar.jpg",
    timezone: "America/Argentina/Buenos_Aires",
    location: {
      es: "Argentina · UTC-3",
      en: "Argentina · UTC-3"
    },
    role: {
      es: "Desarrollador Web, C++ & IA",
      en: "Web, C++ & AI Developer"
    },
    bio: {
      es: "Desarrollo aplicaciones web rápidas, herramientas en C++ y flujos con IA enfocados en rendimiento y claridad.",
      en: "I build fast web applications, C++ tools, and AI workflows focused on performance and clarity."
    },
    focusTag: {
      es: "Web · Sistemas · IA",
      en: "Web · Systems · AI"
    }
  },

  links: [
    {
      id: "website",
      kind: "external",
      icon: "globe",
      url: "https://npx-delta.vercel.app",
      displayUrl: "npx-delta.vercel.app",
      label: { es: "Sitio Web", en: "Website" }
    },
    {
      id: "github",
      kind: "external",
      icon: "github",
      url: "https://github.com/preto18",
      displayUrl: "github.com/preto18",
      label: { es: "GitHub", en: "GitHub" }
    },
    {
      id: "email",
      kind: "email",
      icon: "mail",
      email: "mateopreto971@gmail.com",
      url: "mailto:mateopreto971@gmail.com",
      displayUrl: "mateopreto971@gmail.com",
      label: { es: "Email", en: "Email" }
    }
  ],

  socials: [
    {
      id: "instagram",
      kind: "external",
      icon: "instagram",
      label: { es: "Instagram", en: "Instagram" },
      value: "@mateo.preto",
      url: "https://instagram.com/mateo.preto"
    },
    {
      id: "discord",
      kind: "copy",
      icon: "discord",
      label: { es: "Discord", en: "Discord" },
      value: "preto18"
    },
    {
      id: "phone",
      kind: "copy",
      icon: "phone",
      label: { es: "Teléfono", en: "Phone" },
      value: "+54 9 2477 xxxx-xx"
    }
  ],

  projects: [
    {
      id: "comedor-eest1",
      featured: true,
      title: "Comedor EEST N°1",
      domain: "comedor.eest1.edu.ar",
      status: { es: "PRODUCCIÓN", en: "PRODUCTION" },
      summary: {
        es: "Portal web para gestionar el acceso y servicio diario del comedor escolar de la EEST N°1, con autenticación por DNI para estudiantes, familias y autoridades.",
        en: "Web portal managing daily access and operations for EEST N°1's school cafeteria, featuring DNI-based authentication for students, families, and staff."
      },
      details: {
        es: "Plataforma institucional diseñada para agilizar el registro de asistencia alimentaria, centralizar la administración de turnos y simplificar la consulta diaria desde cualquier dispositivo.",
        en: "Institutional platform built to streamline meal attendance tracking, centralize shift administration, and provide fast daily access across mobile and desktop devices."
      },
      highlights: {
        es: [
          "Acceso directo con credenciales por DNI",
          "Flujo optimizado para uso diario escolar",
          "Interfaz ligera compatible con móviles"
        ],
        en: [
          "Direct DNI-based credential access",
          "Streamlined daily school registration flow",
          "Lightweight mobile-ready interface"
        ]
      },
      techs: ["HTML", "CSS", "JavaScript", "PHP"],
      liveUrl: "https://comedor.eest1.edu.ar",
      repoUrl: null
    },
    {
      id: "preto-lol-coaching",
      featured: true,
      title: "Preto Coaching",
      domain: "preto18.github.io/preto-lol-coaching",
      status: { es: "NUEVO", en: "NEW" },
      summary: {
        es: "Landing page de coaching para League of Legends enfocada en análisis de VODs, macrogame, control de oleadas y mentoría personalizada.",
        en: "League of Legends coaching landing page focused on VOD reviews, macrogame, wave management, and personalized mentoring."
      },
      details: {
        es: "Sitio web construido con TypeScript, HTML y CSS con estética oscura azul noche, dorado y cian, diseñado para presentar sesiones de análisis táctico y mejoras por minuto.",
        en: "Web application built with TypeScript, HTML, and CSS in a dark midnight-navy, gold, and cyan aesthetic, designed to present tactical VOD breakdowns and mentoring."
      },
      highlights: {
        es: [
          "Análisis estructurado de VODs, timings y control de oleadas",
          "Desarrollo en TypeScript desplegado en GitHub Pages",
          "Estética oscura de alto contraste con acentos dorado y cian"
        ],
        en: [
          "Structured VOD breakdowns, timings, and wave management",
          "Built in TypeScript and deployed on GitHub Pages",
          "High-contrast dark UI with gold and cyan accents"
        ]
      },
      techs: ["TypeScript", "HTML", "CSS", "Git"],
      liveUrl: "https://preto18.github.io/preto-lol-coaching/",
      repoUrl: "https://github.com/Preto18/preto-lol-coaching"
    },
    {
      id: "npx-web",
      featured: false,
      title: "NPX",
      domain: "npx-delta.vercel.app",
      status: { es: "ONLINE", en: "LIVE" },
      summary: {
        es: "Sitio web personal y espacio de proyectos con interfaz oscura de alto contraste y arquitectura modular.",
        en: "Personal website and project showcase with high-contrast dark interface and modular architecture."
      },
      details: {
        es: "Desplegado en Vercel como punto central de presencia digital, combinando diseño minimalista oscuro con despliegue continuo y alto rendimiento.",
        en: "Deployed on Vercel as a central digital presence, combining dark minimalist design with continuous deployment and fast loading."
      },
      highlights: {
        es: [
          "Despliegue continuo en Vercel",
          "Interfaz oscura de alta legibilidad",
          "Base modular orientada a rendimiento"
        ],
        en: [
          "Continuous deployment on Vercel",
          "High-contrast dark readability",
          "Performance-oriented modular base"
        ]
      },
      techs: ["HTML", "CSS", "JavaScript", "Git", "IA"],
      liveUrl: "https://npx-delta.vercel.app",
      repoUrl: null
    }
  ],

  technologies: [
    { id: "HTML", name: "HTML", category: { es: "Estructura", en: "Markup" } },
    { id: "CSS", name: "CSS", category: { es: "Diseño", en: "Styling" } },
    { id: "JavaScript", name: "JavaScript", category: { es: "Interactividad", en: "Interactivity" } },
    { id: "C++", name: "C++", category: { es: "Sistemas", en: "Systems" } },
    { id: "PHP", name: "PHP", category: { es: "Backend", en: "Backend" } },
    { id: "Git", name: "Git", category: { es: "Versionado", en: "VCS" } },
    { id: "Linux", name: "Linux", category: { es: "Entorno", en: "Environment" } },
    { id: "IA", name: "IA", category: { es: "Automatización", en: "AI / LLMs" } }
  ],

  i18n: {
    es: {
      skipLink: "Ir al contenido principal",
      linksHeading: "Enlaces principales",
      socialsHeading: "Redes sociales",
      projectsHeading: "Proyectos Destacados",
      projectsHint: "comedor.eest1.edu.ar · Preto Coaching · NPX",
      techHeading: "Tecnologías",
      inspectProject: "Ver detalles",
      visitSite: "Visitar sitio",
      viewRepo: "Ver código",
      copyEmailBtn: "Copiar",
      sendEmailBtn: "Enviar",
      shareBtn: "Compartir enlace de esta página",
      linkCopied: "Enlace de la página copiado",
      emailCopied: "Email copiado: mateopreto971@gmail.com",
      emailCopyFailed: "No se pudo copiar; usa mateopreto971@gmail.com",
      copiedValue: (label, value) => `${label} copiado: ${value}`,
      copyFailedValue: (value) => `No se pudo copiar; usa ${value}`,
      modalClose: "Cerrar ventana",
      modalHighlights: "Puntos clave",
      modalStack: "Stack aplicado"
    },
    en: {
      skipLink: "Skip to main content",
      linksHeading: "Main links",
      socialsHeading: "Socials",
      projectsHeading: "Featured Projects",
      projectsHint: "comedor.eest1.edu.ar · Preto Coaching · NPX",
      techHeading: "Technologies",
      inspectProject: "Inspect details",
      visitSite: "Visit site",
      viewRepo: "View source",
      copyEmailBtn: "Copy",
      sendEmailBtn: "Send",
      shareBtn: "Share page link",
      linkCopied: "Page link copied to clipboard",
      emailCopied: "Email copied: mateopreto971@gmail.com",
      emailCopyFailed: "Clipboard unavailable; use mateopreto971@gmail.com",
      copiedValue: (label, value) => `${label} copied: ${value}`,
      copyFailedValue: (value) => `Clipboard unavailable; use ${value}`,
      modalClose: "Close dialog",
      modalHighlights: "Key highlights",
      modalStack: "Stack used"
    }
  }
};
