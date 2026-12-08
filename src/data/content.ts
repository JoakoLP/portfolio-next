export type Locale = "es" | "en";

export interface NavItem {
  id: "projects" | "experience" | "stack" | "contact";
  href: string;
  label: string;
}

export interface SiteInfo {
  name: string;
  monogram: string;
  domain: string;
  url: string;
  email: string;
  github: string;
  linkedin: string;
  cvPath: string;
  cvFileName: string;
}

export interface NavbarContent {
  skipToContent: string;
  brandAriaLabel: string;
  navAriaLabel: string;
  items: NavItem[];
  cvLabel: string;
  cvDownloadLabel: string;
  cvAriaLabel: string;
  languageToggleLabel: string;
  languageToggleTooltip: string;
  languageToggleAriaLabel: string;
  themeToggleTooltip: string;
  themeToggleAriaLabel: string;
  menuOpenAriaLabel: string;
  menuTitle: string;
  menuDescription: string;
}

export interface FooterContent {
  headline: string;
  availability: string;
  backToTop: string;
  githubAriaLabel: string;
  linkedinAriaLabel: string;
  emailAriaLabel: string;
  builtWith: string;
}

export interface HeroHighlight {
  label: string;
  value: string;
}

export interface HeroContent {
  availability: string;
  headline: string;
  summary: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryCtaAriaLabel: string;
  contactCta: string;
  githubAriaLabel: string;
  linkedinAriaLabel: string;
  highlights: HeroHighlight[];
}

export interface ProjectsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  detailsAction: string;
  liveSiteLabel: string;
  livePrototypeLabel: string;
  privateCodebaseLabel: string;
  academicPrototypeLabel: string;
  drawer: {
    contextLabel: string;
    roleLabel: string;
    overviewHeading: string;
    architectureHeading: string;
    decisionsHeading: string;
    stackHeading: string;
    openExternalAriaPrefix: string;
  };
}

export interface LocaleContent {
  nav: NavbarContent;
  hero: HeroContent;
  projects: ProjectsContent;
  footer: FooterContent;
}

export const SITE_INFO: SiteInfo = {
  name: "Joaquín Takara",
  monogram: "JT",
  domain: "joaquintakara.com",
  url: "https://joaquintakara.com",
  email: "joakotakara@gmail.com",
  github: "https://github.com/JoakoLP",
  linkedin: "https://linkedin.com/in/joaquintakara",
  cvPath: "/cv/Joaquin_Takara_CV.pdf",
  cvFileName: "Joaquin_Takara_CV.pdf",
};

export const CONTENT: Record<Locale, LocaleContent> = {
  es: {
    nav: {
      skipToContent: "Saltar al contenido principal",
      brandAriaLabel: "Joaquín Takara — Ir al inicio",
      navAriaLabel: "Navegación principal",
      items: [
        { id: "projects", href: "#projects", label: "Proyectos" },
        { id: "experience", href: "#experience", label: "Trayectoria" },
        { id: "stack", href: "#stack", label: "Stack" },
        { id: "contact", href: "#contact", label: "Contacto" },
      ],
      cvLabel: "CV",
      cvDownloadLabel: "Descargar CV (PDF)",
      cvAriaLabel: "Descargar currículum de Joaquín Takara en PDF",
      languageToggleLabel: "EN",
      languageToggleTooltip: "Cambiar a inglés",
      languageToggleAriaLabel: "Cambiar idioma a inglés",
      themeToggleTooltip: "Cambiar tema",
      themeToggleAriaLabel: "Cambiar entre modo claro y oscuro",
      menuOpenAriaLabel: "Abrir menú de navegación",
      menuTitle: "Navegación",
      menuDescription: "Secciones del portfolio y acciones rápidas.",
    },
    footer: {
      headline:
        "Full Stack Developer · Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN)",
      availability: "Disponible para roles Full-Time · Remoto / Híbrido",
      backToTop: "Arriba",
      githubAriaLabel: "Abrir perfil de GitHub de Joaquín Takara",
      linkedinAriaLabel: "Abrir perfil de LinkedIn de Joaquín Takara",
      emailAriaLabel: "Enviar correo a joakotakara@gmail.com",
      builtWith: "Next.js · TypeScript · Tailwind CSS",
    },
    hero: {
      availability: "Disponible para roles Full-Time · Remoto / Híbrido",
      headline:
        "Full Stack Developer · Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN)",
      summary:
        "Construyo aplicaciones web con foco en arquitectura clara, tipado estricto y rendimiento. Combino desarrollo Full Stack moderno (Next.js, React, TypeScript, PostgreSQL) con una base sólida en ingeniería de software y modelado de sistemas.",
      primaryCta: "Ver proyectos",
      secondaryCta: "Descargar CV",
      secondaryCtaAriaLabel: "Descargar currículum de Joaquín Takara en PDF",
      contactCta: "Contacto",
      githubAriaLabel: "Abrir perfil de GitHub de Joaquín Takara",
      linkedinAriaLabel: "Abrir perfil de LinkedIn de Joaquín Takara",
      highlights: [
        {
          label: "Perfil",
          value: "Full Stack Developer · Junior / Trainee",
        },
        {
          label: "Formación",
          value: "Ing. en Sistemas (UTN) · 3er año finalizado",
        },
        {
          label: "Stack Principal",
          value: "TypeScript · Next.js · React · PostgreSQL",
        },
      ],
    },
    projects: {
      eyebrow: "01 / Proyectos Destacados",
      title: "Casos de estudio y trabajo técnico",
      subtitle:
        "Selección de proyectos con foco en arquitectura frontend, modelado de datos y decisiones técnicas verificables.",
      detailsAction: "Ver arquitectura",
      liveSiteLabel: "Sitio en vivo",
      livePrototypeLabel: "Prototipo en vivo",
      privateCodebaseLabel: "Código privado",
      academicPrototypeLabel: "Prototipo académico",
      drawer: {
        contextLabel: "Contexto",
        roleLabel: "Rol",
        overviewHeading: "Enfoque técnico",
        architectureHeading: "Arquitectura implementada",
        decisionsHeading: "Decisiones clave",
        stackHeading: "Stack tecnológico",
        openExternalAriaPrefix: "Abrir enlace externo de",
      },
    },
  },
  en: {
    nav: {
      skipToContent: "Skip to main content",
      brandAriaLabel: "Joaquín Takara — Go to top",
      navAriaLabel: "Primary navigation",
      items: [
        { id: "projects", href: "#projects", label: "Projects" },
        { id: "experience", href: "#experience", label: "Experience" },
        { id: "stack", href: "#stack", label: "Stack" },
        { id: "contact", href: "#contact", label: "Contact" },
      ],
      cvLabel: "CV",
      cvDownloadLabel: "Download Resume (PDF)",
      cvAriaLabel: "Download Joaquín Takara's resume in PDF format",
      languageToggleLabel: "ES",
      languageToggleTooltip: "Switch to Spanish",
      languageToggleAriaLabel: "Switch language to Spanish",
      themeToggleTooltip: "Toggle theme",
      themeToggleAriaLabel: "Switch between light and dark mode",
      menuOpenAriaLabel: "Open navigation menu",
      menuTitle: "Navigation",
      menuDescription: "Portfolio sections and quick actions.",
    },
    footer: {
      headline:
        "Full Stack Developer · Senior Information Systems Engineering Student (UTN)",
      availability: "Available for Full-Time Roles · Remote / Hybrid",
      backToTop: "Top",
      githubAriaLabel: "Open Joaquín Takara's GitHub profile",
      linkedinAriaLabel: "Open Joaquín Takara's LinkedIn profile",
      emailAriaLabel: "Send email to joakotakara@gmail.com",
      builtWith: "Next.js · TypeScript · Tailwind CSS",
    },
    hero: {
      availability: "Available for Full-Time Roles · Remote / Hybrid",
      headline:
        "Full Stack Developer · Senior Information Systems Engineering Student (UTN)",
      summary:
        "I build web applications focused on clear architecture, strict type safety, and performance. Combining modern Full Stack development (Next.js, React, TypeScript, PostgreSQL) with a strong foundation in software engineering and systems modeling.",
      primaryCta: "View projects",
      secondaryCta: "Download Resume",
      secondaryCtaAriaLabel: "Download Joaquín Takara's resume in PDF format",
      contactCta: "Contact",
      githubAriaLabel: "Open Joaquín Takara's GitHub profile",
      linkedinAriaLabel: "Open Joaquín Takara's LinkedIn profile",
      highlights: [
        {
          label: "Role",
          value: "Full Stack Developer · Junior / Trainee",
        },
        {
          label: "Education",
          value: "Systems Engineering (UTN) · 3rd year completed",
        },
        {
          label: "Core Stack",
          value: "TypeScript · Next.js · React · PostgreSQL",
        },
      ],
    },
    projects: {
      eyebrow: "01 / Featured Projects",
      title: "Case studies & technical work",
      subtitle:
        "Selected projects focused on frontend architecture, data modeling, and deliberate engineering decisions.",
      detailsAction: "View architecture",
      liveSiteLabel: "Live Site",
      livePrototypeLabel: "Live Prototype",
      privateCodebaseLabel: "Private codebase",
      academicPrototypeLabel: "Academic prototype",
      drawer: {
        contextLabel: "Context",
        roleLabel: "Role",
        overviewHeading: "Technical overview",
        architectureHeading: "Implemented architecture",
        decisionsHeading: "Key engineering decisions",
        stackHeading: "Tech stack",
        openExternalAriaPrefix: "Open external link for",
      },
    },
  },
};
