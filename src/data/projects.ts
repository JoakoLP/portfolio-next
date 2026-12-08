import type { Locale } from "@/data/content";

export type ProjectId = "matchlibrary" | "sigri" | "lactar";

export type ProjectLiveLinkKind = "live" | "prototype";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  role: string;
  summary: string;
  overview: string;
  stack: string[];
  architecture: string[];
  decisions: string[];
  liveUrl?: string;
  liveLinkKind?: ProjectLiveLinkKind;
  isPrivateCodebase?: boolean;
  /**
   * Optional .webp capture located under /public/projects/ (e.g. "/projects/matchlibrary.webp").
   * When omitted, ProjectCard and ProjectDrawer render a lightweight architectural preview.
   */
  image?: ProjectImage;
}

export const PROJECTS: Record<Locale, Project[]> = {
  es: [
    {
      id: "matchlibrary",
      index: "01",
      title: "MatchLibrary",
      subtitle: "Comparador client-side de bibliotecas de Steam y Family Sharing",
      context: "Producto web en producción",
      role: "Diseño y desarrollo Full Stack",
      summary:
        "Aplicación web client-side para comparar bibliotecas de Steam entre usuarios y verificar disponibilidad de Family Sharing sin depender de una base de datos en servidor.",
      overview:
        "MatchLibrary resuelve el cruce de catálogos de Steam entre múltiples cuentas directamente en el navegador. El sistema combina autenticación segura con almacenamiento local estructurado para ofrecer consultas instantáneas y filtrado en tiempo real sin costos ni latencia de una base de datos centralizada.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Auth.js",
        "IndexedDB",
      ],
      architecture: [
        "Persistencia local estructurada mediante IndexedDB para almacenar perfiles, catálogos sincronizados e índices de consulta en el cliente.",
        "Flujo de autenticación y manejo de sesiones con Auth.js integrado sobre App Router.",
        "Motor de intersección y filtrado dinámico en memoria para comparar títulos compartidos y compatibilidad de Family Sharing en tiempo real.",
        "Normalización tipada en TypeScript de payloads externos para mantener consistencia en toda la capa de estado.",
      ],
      decisions: [
        "Se optó por una arquitectura client-side con IndexedDB en lugar de una base de datos en servidor para eliminar latencia de lectura en filtros repetitivos y simplificar la infraestructura.",
        "Se priorizó el caché local incremental para evitar llamadas redundantes a endpoints externos y mantener una experiencia fluida con bibliotecas extensas.",
        "Se diseñó una interfaz sobria orientada a escaneo rápido de catálogos, con filtros combinables y feedback inmediato.",
      ],
      liveUrl: "https://matchlibrary.com/",
      liveLinkKind: "live",
      isPrivateCodebase: true,
      image: {
        src: "/projects/matchlibrary.webp",
        alt: "Captura de pantalla de MatchLibrary mostrando la portada de autenticación con Steam",
      },
    },
    {
      id: "sigri",
      index: "02",
      title: "SIGRI – Plataforma de Gestión de Riesgo de Inundaciones",
      subtitle: "Dashboard GIS y prototipado integral para monitoreo hídrico",
      context: "Ingeniería en Sistemas de Información · UTN",
      role: "Ingeniería de requerimientos, prototipado y Frontend",
      summary:
        "Prototipado de baja, media y alta fidelidad junto a un dashboard interactivo con visualización georreferenciada (GIS) para monitoreo y toma de decisiones ante riesgo de inundaciones.",
      overview:
        "SIGRI aborda la visualización de alertas y zonas críticas frente a eventos de inundación mediante una interfaz cartográfica interactiva. El proyecto abarcó desde el relevamiento y especificación de requerimientos hasta la validación mediante un prototipo interactivo desplegado en la web.",
      stack: ["React", "TypeScript", "GIS / Mapas Interactivos"],
      architecture: [
        "Evolución iterativa de prototipos (baja, media y alta fidelidad) alineados a escenarios operativos y casos de uso definidos en ingeniería de requerimientos.",
        "Dashboard modular con capas georreferenciadas (GIS) desacopladas de los paneles de monitoreo y estado.",
        "Arquitectura de componentes reutilizables tipados en TypeScript para indicadores, capas cartográficas y controles de filtrado espacial.",
      ],
      decisions: [
        "Se desacopló la capa de visualización cartográfica de la lógica de presentación de alertas para facilitar el mantenimiento y la incorporación de nuevas fuentes de datos.",
        "Se priorizó la claridad visual y la jerarquía de información en el dashboard para acelerar la lectura operativa durante situaciones de contingencia.",
      ],
      liveUrl: "https://dsi-grupo-01-sigri.vercel.app/",
      liveLinkKind: "prototype",
      image: {
        src: "/projects/sigri.webp",
        alt: "Captura de pantalla del prototipo SIGRI mostrando el mapa georreferenciado GIS con zonas de riesgo y sensores",
      },
    },
    {
      id: "lactar",
      index: "03",
      title: "Proyecto LACTAR – Sistema de Gestión",
      subtitle: "Arquitectura frontend y modelado relacional para gestión integral",
      context: "Proyecto académico · UTN",
      role: "Arquitectura Frontend y modelado de datos",
      summary:
        "Arquitectura frontend e implementación de prototipo funcional para un sistema integral de gestión desarrollado en UTN, con modelado relacional de datos e integración con BaaS.",
      overview:
        "LACTAR fue concebido como un sistema integral de gestión orientado a centralizar procesos operativos y trazabilidad de registros. El trabajo se centró en diseñar una arquitectura frontend escalable conectada a un esquema relacional normalizado en PostgreSQL mediante Supabase.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL)",
      ],
      architecture: [
        "Aplicación estructurada en Next.js (App Router) con separación clara entre vistas, componentes de dominio y capa de acceso a datos.",
        "Modelado relacional en PostgreSQL garantizando integridad referencial y consultas eficientes para los flujos principales de gestión.",
        "Integración directa con Supabase como BaaS para persistencia, consultas tipadas y validación rápida del prototipo funcional.",
      ],
      decisions: [
        "Se eligió Supabase sobre PostgreSQL para combinar el rigor de un modelo relacional normalizado con velocidad de iteración durante el desarrollo del prototipo.",
        "Se aplicó tipado estricto de entidades entre el esquema de base de datos y los formularios de interfaz para reducir errores en tiempo de desarrollo.",
      ],
      image: {
        src: "/projects/lactar.webp",
        alt: "Captura de pantalla del Sistema LACTAR mostrando el módulo de Producción y Tinas junto a la tabla de lotes registrados y trazabilidad",
      },
    },
  ],
  en: [
    {
      id: "matchlibrary",
      index: "01",
      title: "MatchLibrary",
      subtitle: "Client-side Steam library comparison & Family Sharing checker",
      context: "Production Web Application",
      role: "Full Stack Design & Engineering",
      summary:
        "Client-side web application for comparing Steam libraries across users and checking Family Sharing eligibility without relying on a server-side database.",
      overview:
        "MatchLibrary solves cross-account Steam catalog comparison directly in the browser. It combines secure authentication with structured local storage to deliver instant queries and real-time filtering without the latency or operational overhead of a centralized database.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Auth.js",
        "IndexedDB",
      ],
      architecture: [
        "Structured client-side persistence powered by IndexedDB to store synced profiles, game catalogs, and query indexes locally.",
        "Authentication and session management built with Auth.js on top of the Next.js App Router.",
        "In-memory set intersection and dynamic filtering engine to evaluate shared titles and Family Sharing compatibility in real time.",
        "Strict TypeScript normalization layer for external API payloads to preserve type integrity across state updates.",
      ],
      decisions: [
        "Chose a client-side IndexedDB architecture over a server database to deliver zero-latency repeated filtering while keeping infrastructure lean.",
        "Implemented incremental local caching to minimize redundant external API requests and preserve responsiveness on large libraries.",
        "Designed a high-contrast, scannable catalog interface with composable filters and immediate visual feedback.",
      ],
      liveUrl: "https://matchlibrary.com/",
      liveLinkKind: "live",
      isPrivateCodebase: true,
      image: {
        src: "/projects/matchlibrary.webp",
        alt: "MatchLibrary screenshot showing the Steam authentication landing screen",
      },
    },
    {
      id: "sigri",
      index: "02",
      title: "SIGRI – Flood Risk Management Platform",
      subtitle: "GIS interactive dashboard & full-cycle prototyping",
      context: "Information Systems Engineering · UTN",
      role: "Requirements Engineering, Prototyping & Frontend",
      summary:
        "Low-, mid-, and high-fidelity prototyping alongside an interactive GIS dashboard with georeferenced visualization for flood risk monitoring and decision-making.",
      overview:
        "SIGRI addresses flood alert monitoring and critical-zone mapping through an interactive cartographic interface. The work spanned requirements engineering and iterative prototyping through to a live interactive web prototype.",
      stack: ["React", "TypeScript", "GIS / Interactive Maps"],
      architecture: [
        "Iterative low-, mid-, and high-fidelity prototyping grounded in operational workflows and formal requirements engineering.",
        "Modular dashboard architecture decoupling georeferenced GIS map layers from status and monitoring panels.",
        "Reusable, strictly typed TypeScript components for operational indicators, map overlays, and spatial filter controls.",
      ],
      decisions: [
        "Separated map rendering primitives from alert presentation logic to simplify maintenance and support future data layers.",
        "Prioritized information hierarchy and visual clarity so operators can interpret risk indicators rapidly under pressure.",
      ],
      liveUrl: "https://dsi-grupo-01-sigri.vercel.app/",
      liveLinkKind: "prototype",
      image: {
        src: "/projects/sigri.webp",
        alt: "SIGRI live prototype screenshot displaying the georeferenced GIS map with flood risk zones and sensors",
      },
    },
    {
      id: "lactar",
      index: "03",
      title: "LACTAR Project – Management System",
      subtitle: "Frontend architecture & relational modeling for core operations",
      context: "Academic Engineering Project · UTN",
      role: "Frontend Architecture & Data Modeling",
      summary:
        "Frontend architecture and functional prototype implementation for a comprehensive management system developed at UTN, featuring relational data modeling and BaaS integration.",
      overview:
        "LACTAR was designed as an end-to-end management system to centralize operational workflows and record traceability. The effort focused on building a maintainable frontend architecture backed by a normalized PostgreSQL schema through Supabase.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL)",
      ],
      architecture: [
        "Next.js App Router frontend organized with clear boundaries between views, domain UI modules, and data access utilities.",
        "Normalized PostgreSQL relational schema enforcing referential integrity across core management workflows.",
        "Direct Supabase BaaS integration for persistence, typed queries, and rapid functional prototype validation.",
      ],
      decisions: [
        "Selected Supabase on PostgreSQL to combine relational data rigor with fast iteration during functional prototype validation.",
        "Enforced strict TypeScript contracts between database entities and UI forms to catch schema mismatches at compile time.",
      ],
      image: {
        src: "/projects/lactar.webp",
        alt: "LACTAR management system screenshot showing the production registration module and batch traceability table",
      },
    },
  ],
};
