export type Locale = "es" | "en";

export interface NavItem {
  id: "projects" | "experience" | "stack" | "contact";
  href: string;
  label: string;
}

export interface CvAsset {
  path: string;
  fileName: string;
}

export interface SiteInfo {
  name: string;
  monogram: string;
  domain: string;
  url: string;
  email: string;
  github: string;
  linkedin: string;
  cv: Record<Locale, CvAsset>;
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
  moreProjectsHeading: string;
  moreProjectsSubtitle: string;
  showMoreAction: string;
  showLessAction: string;
  screensCountLabel: string;
  drawer: {
    contextLabel: string;
    roleLabel: string;
    overviewHeading: string;
    architectureHeading: string;
    decisionsHeading: string;
    stackHeading: string;
    openExternalAriaPrefix: string;
    previousImageAriaLabel: string;
    nextImageAriaLabel: string;
    selectImageAriaPrefix: string;
    expandImageLabel: string;
    expandImageAriaLabel: string;
    closeLightboxAriaLabel: string;
  };
}

export type TechStackCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "engineering"
  | "tools";

export interface TechStackCategory {
  id: TechStackCategoryId;
  index: string;
  name: string;
  description: string;
  items: string[];
}

export interface TechStackContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: TechStackCategory[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  status?: string;
  details: string;
}

export interface ExperienceEducationContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  experienceHeading: string;
  educationHeading: string;
  experience: ExperienceItem[];
  education: EducationItem[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  availability: string;
  emailLabel: string;
  copyEmailLabel: string;
  copiedEmailLabel: string;
  copyEmailAriaLabel: string;
  copiedAnnouncement: string;
  sendEmailLabel: string;
  sendEmailAriaLabel: string;
  channelsHeading: string;
  githubDescription: string;
  githubAriaLabel: string;
  linkedinDescription: string;
  linkedinAriaLabel: string;
  cvLabel: string;
  cvDescription: string;
  cvAriaLabel: string;
}

export interface LocaleContent {
  nav: NavbarContent;
  hero: HeroContent;
  projects: ProjectsContent;
  experienceEducation: ExperienceEducationContent;
  techStack: TechStackContent;
  contact: ContactContent;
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
  cv: {
    es: {
      path: "/cv/Joaquin_Takara_CV_ES.pdf",
      fileName: "Joaquin_Takara_CV_ES.pdf",
    },
    en: {
      path: "/cv/Joaquin_Takara_CV_EN.pdf",
      fileName: "Joaquin_Takara_CV_EN.pdf",
    },
  },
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
      moreProjectsHeading: "Otros proyectos",
      moreProjectsSubtitle:
        "Desarrollos adicionales y trabajos freelance con foco en entrega end-to-end.",
      showMoreAction: "Ver más proyectos",
      showLessAction: "Mostrar menos",
      screensCountLabel: "capturas",
      drawer: {
        contextLabel: "Contexto",
        roleLabel: "Rol",
        overviewHeading: "Enfoque técnico",
        architectureHeading: "Arquitectura implementada",
        decisionsHeading: "Decisiones clave",
        stackHeading: "Stack tecnológico",
        openExternalAriaPrefix: "Abrir enlace externo de",
        previousImageAriaLabel: "Ver captura anterior",
        nextImageAriaLabel: "Ver captura siguiente",
        selectImageAriaPrefix: "Ver captura",
        expandImageLabel: "Ampliar",
        expandImageAriaLabel: "Abrir captura en pantalla ampliada",
        closeLightboxAriaLabel: "Cerrar vista ampliada",
      },
    },
    experienceEducation: {
      eyebrow: "02 / Trayectoria",
      title: "Experiencia laboral y formación académica",
      subtitle:
        "Recorrido profesional en desarrollo web y soporte técnico, respaldado por formación universitaria en Ingeniería en Sistemas de Información.",
      experienceHeading: "Experiencia Laboral",
      educationHeading: "Formación Académica",
      experience: [
        {
          id: "startup-freelance",
          role: "Full Stack Developer",
          organization: "Startup (Contrato Freelance)",
          period: "2026 (1 mes)",
          summary:
            "Desarrollo integral, maquetación y puesta en producción de la plataforma web completa como único desarrollador a cargo.",
          highlights: [
            "Implementación end-to-end con React, Next.js y Tailwind CSS orientada a rendimiento y mantenibilidad.",
            "Integración de APIs, arquitectura de componentes y optimización de SEO técnico para producción.",
          ],
          tags: ["React", "Next.js", "Tailwind CSS", "APIs", "SEO Técnico"],
        },
        {
          id: "pc-technician-freelance",
          role: "Técnico de Armado, Reparación y Mantenimiento de Computadoras",
          organization: "Freelance",
          period: "2019 – Presente",
          summary:
            "Diagnóstico integral de hardware y software, ensamblado a medida, mantenimiento preventivo y soporte técnico continuo.",
          highlights: [
            "Resolución de incidentes de hardware, sistema operativo y redes en entornos Windows y Linux.",
            "Asesoramiento técnico en selección de componentes, optimización de equipos y recuperación de sistemas.",
          ],
          tags: ["Hardware", "Windows", "Linux", "Diagnóstico"],
        },
      ],
      education: [
        {
          id: "utn-isi",
          institution: "Universidad Tecnológica Nacional (UTN)",
          program: "Ingeniería en Sistemas de Información",
          period: "2024 – En curso",
          status: "3er año finalizado",
          details:
            "3er año finalizado (inicio de 4to año en 2027). Formación en algoritmos, estructuras de datos, paradigmas de programación, bases de datos, arquitectura de sistemas e ingeniería de software.",
        },
        {
          id: "academia-numen",
          institution: "Academia Numen",
          program: "Diplomatura en Desarrollo Web Full Stack",
          period: "2022 – 2023",
          status: "Finalizado",
          details:
            "Formación intensiva en desarrollo web Full Stack con JavaScript, React, Node.js, bases de datos y buenas prácticas de construcción de aplicaciones web.",
        },
      ],
    },
    techStack: {
      eyebrow: "03 / Stack Técnico",
      title: "Tecnologías, fundamentos y herramientas",
      subtitle:
        "Conjunto técnico organizado por capa y disciplina, desde desarrollo Full Stack hasta modelado de sistemas e infraestructura de trabajo.",
      categories: [
        {
          id: "languages",
          index: "01",
          name: "Lenguajes",
          description:
            "Base de programación tipada, desarrollo web estándar, scripting y consultas relacionales.",
          items: [
            "JavaScript (ES6+)",
            "TypeScript",
            "Python",
            "SQL",
            "C",
            "HTML5",
            "CSS3",
          ],
        },
        {
          id: "frontend",
          index: "02",
          name: "Frontend & Frameworks",
          description:
            "Construcción de interfaces accesibles, arquitectura de componentes y diseño responsive.",
          items: [
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Responsive Design",
          ],
        },
        {
          id: "backend",
          index: "03",
          name: "Backend & Bases de Datos",
          description:
            "Diseño de APIs REST, persistencia relacional y documental, e integración con BaaS.",
          items: [
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Supabase",
            "MySQL",
            "MongoDB",
            "APIs REST / RESTful",
          ],
        },
        {
          id: "engineering",
          index: "04",
          name: "Ingeniería & Metodologías",
          description:
            "Análisis, diseño orientado a objetos, modelado de datos y trabajo iterativo en equipo.",
          items: [
            "POO",
            "Patrones de Diseño",
            "Modelado de Datos",
            "UML",
            "Metodologías Ágiles (Scrum)",
          ],
        },
        {
          id: "tools",
          index: "05",
          name: "Herramientas & Entornos",
          description:
            "Control de versiones, contenedores, entornos UNIX y despliegue continuo.",
          items: [
            "Git",
            "GitHub",
            "Docker",
            "Linux/Bash",
            "Vercel",
            "VS Code",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "04 / Contacto",
      title: "Hablemos sobre oportunidades Full-Time",
      subtitle:
        "Disponible para sumarme a equipos de ingeniería en roles Full Stack Junior / Trainee (remoto o híbrido). Respuesta directa por email o LinkedIn.",
      availability: "Disponible para roles Full-Time · Remoto / Híbrido",
      emailLabel: "Correo directo",
      copyEmailLabel: "Copiar email",
      copiedEmailLabel: "Copiado",
      copyEmailAriaLabel: "Copiar dirección de correo joakotakara@gmail.com",
      copiedAnnouncement: "Correo electrónico copiado al portapapeles.",
      sendEmailLabel: "Enviar correo",
      sendEmailAriaLabel: "Abrir cliente de correo para escribir a joakotakara@gmail.com",
      channelsHeading: "Enlaces profesionales",
      githubDescription: "Repositorios públicos y actividad técnica",
      githubAriaLabel: "Abrir perfil de GitHub de Joaquín Takara",
      linkedinDescription: "Perfil profesional y contacto directo",
      linkedinAriaLabel: "Abrir perfil de LinkedIn de Joaquín Takara",
      cvLabel: "Currículum Vitae (PDF)",
      cvDescription: "Versión ATS de 1 página lista para descargar",
      cvAriaLabel: "Descargar currículum de Joaquín Takara en PDF",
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
      moreProjectsHeading: "More projects",
      moreProjectsSubtitle:
        "Additional builds and freelance work delivered end-to-end.",
      showMoreAction: "Show more projects",
      showLessAction: "Show less",
      screensCountLabel: "screens",
      drawer: {
        contextLabel: "Context",
        roleLabel: "Role",
        overviewHeading: "Technical overview",
        architectureHeading: "Implemented architecture",
        decisionsHeading: "Key engineering decisions",
        stackHeading: "Tech stack",
        openExternalAriaPrefix: "Open external link for",
        previousImageAriaLabel: "View previous screenshot",
        nextImageAriaLabel: "View next screenshot",
        selectImageAriaPrefix: "View screenshot",
        expandImageLabel: "Expand",
        expandImageAriaLabel: "Open screenshot in enlarged view",
        closeLightboxAriaLabel: "Close enlarged view",
      },
    },
    experienceEducation: {
      eyebrow: "02 / Experience & Education",
      title: "Work experience & academic background",
      subtitle:
        "Hands-on experience shipping web software and technical support, grounded in formal university training in Information Systems Engineering.",
      experienceHeading: "Work Experience",
      educationHeading: "Education",
      experience: [
        {
          id: "startup-freelance",
          role: "Full Stack Developer",
          organization: "Startup (Freelance Contract)",
          period: "2026 (1 month)",
          summary:
            "End-to-end development, layout implementation, and production launch of the full web platform as the sole developer responsible.",
          highlights: [
            "Built the production application with React, Next.js, and Tailwind CSS with focus on performance and maintainability.",
            "Handled API integrations, reusable component architecture, and technical SEO setup prior to launch.",
          ],
          tags: ["React", "Next.js", "Tailwind CSS", "APIs", "Technical SEO"],
        },
        {
          id: "pc-technician-freelance",
          role: "PC Assembly, Repair & Maintenance Technician",
          organization: "Freelance",
          period: "2019 – Present",
          summary:
            "Comprehensive hardware and software diagnostics, custom system builds, preventive maintenance, and ongoing technical support.",
          highlights: [
            "Troubleshooting hardware, operating system, and system stability issues across Windows and Linux environments.",
            "Hardware component specification, workstation optimization, and system recovery for clients.",
          ],
          tags: ["Hardware", "Windows", "Linux", "Diagnostics"],
        },
      ],
      education: [
        {
          id: "utn-isi",
          institution: "Universidad Tecnológica Nacional (UTN)",
          program: "Information Systems Engineering",
          period: "2024 – Present",
          status: "3rd year completed",
          details:
            "3rd year completed (starting 4th year in 2027). Coursework covering algorithms, data structures, software engineering, databases, systems design, and UML modeling.",
        },
        {
          id: "academia-numen",
          institution: "Academia Numen",
          program: "Full Stack Web Development Diploma",
          period: "2022 – 2023",
          status: "Completed",
          details:
            "Comprehensive training in Full Stack web development covering JavaScript, React, Node.js, relational/NoSQL databases, and REST API fundamentals.",
        },
      ],
    },
    techStack: {
      eyebrow: "03 / Tech Stack",
      title: "Technologies, fundamentals & tooling",
      subtitle:
        "Technical capabilities organized by layer and engineering discipline, from Full Stack web development to systems modeling and deployment workflows.",
      categories: [
        {
          id: "languages",
          index: "01",
          name: "Languages",
          description:
            "Strongly typed web development, systems fundamentals, scripting, and relational querying.",
          items: [
            "JavaScript (ES6+)",
            "TypeScript",
            "Python",
            "SQL",
            "C",
            "HTML5",
            "CSS3",
          ],
        },
        {
          id: "frontend",
          index: "02",
          name: "Frontend & Frameworks",
          description:
            "Accessible interfaces, composable component architectures, and responsive design.",
          items: [
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Responsive Design",
          ],
        },
        {
          id: "backend",
          index: "03",
          name: "Backend & Databases",
          description:
            "REST API design, relational and document persistence, and BaaS integrations.",
          items: [
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Supabase",
            "MySQL",
            "MongoDB",
            "REST / RESTful APIs",
          ],
        },
        {
          id: "engineering",
          index: "04",
          name: "Engineering & Methodologies",
          description:
            "Object-oriented design, data modeling, formal system specification, and agile delivery.",
          items: [
            "OOP",
            "Design Patterns",
            "Data Modeling",
            "UML",
            "Agile Methodologies (Scrum)",
          ],
        },
        {
          id: "tools",
          index: "05",
          name: "Tools & Environments",
          description:
            "Version control, containerization, Linux shell workflows, and continuous deployment.",
          items: [
            "Git",
            "GitHub",
            "Docker",
            "Linux/Bash",
            "Vercel",
            "VS Code",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "04 / Contact",
      title: "Let's talk about Full-Time roles",
      subtitle:
        "Available to join engineering teams in Full Stack Developer Junior / Trainee positions (remote or hybrid). Reach out directly via email or LinkedIn.",
      availability: "Available for Full-Time Roles · Remote / Hybrid",
      emailLabel: "Direct email",
      copyEmailLabel: "Copy email",
      copiedEmailLabel: "Copied",
      copyEmailAriaLabel: "Copy email address joakotakara@gmail.com",
      copiedAnnouncement: "Email address copied to clipboard.",
      sendEmailLabel: "Send email",
      sendEmailAriaLabel: "Open email client to message joakotakara@gmail.com",
      channelsHeading: "Professional links",
      githubDescription: "Public repositories and engineering work",
      githubAriaLabel: "Open Joaquín Takara's GitHub profile",
      linkedinDescription: "Professional profile and direct messaging",
      linkedinAriaLabel: "Open Joaquín Takara's LinkedIn profile",
      cvLabel: "Resume / CV (PDF)",
      cvDescription: "1-page ATS-friendly version ready to download",
      cvAriaLabel: "Download Joaquín Takara's resume in PDF format",
    },
  },
};
