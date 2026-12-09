import type { Locale } from "@/data/content";

export type ProjectId = "matchlibrary" | "viandas" | "sigri" | "lactar";

export type ProjectLiveLinkKind = "live" | "prototype";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: ProjectId;
  index: string;
  featured: boolean;
  wide?: boolean;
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
   * Primary .webp preview located under /public/projects/.
   */
  image?: ProjectImage;
  /**
   * Optional curated gallery of .webp captures displayed interactively inside ProjectDrawer.
   */
  gallery?: ProjectImage[];
}

export const PROJECTS: Record<Locale, Project[]> = {
  es: [
    {
      id: "matchlibrary",
      index: "01",
      featured: true,
      wide: true,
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
      id: "viandas",
      index: "02",
      featured: true,
      title: "Viandas – Plataforma de Pedidos y Panel de Gestión",
      subtitle: "E-commerce con checkout por WhatsApp y backoffice por roles",
      context: "Startup · Contrato Freelance (2026)",
      role: "Full Stack Developer (único desarrollador)",
      summary:
        "Plataforma web completa de pedidos online con catálogo por categorías y variantes, carrito persistente, envío estructurado por WhatsApp y panel administrativo con permisos por rol.",
      overview:
        "Desarrollada de extremo a extremo como único desarrollador a cargo durante un contrato freelance de 1 mes. Combina una tienda orientada a conversión (catálogo con vista lista/mosaico, selección de variantes y checkout directo a WhatsApp con identificador único de pedido) junto a un panel de administración en tiempo real para gestionar pedidos, productos, categorías, puntos de retiro y accesos por rol.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL)",
        "Zustand",
      ],
      architecture: [
        "Frontend y rutas de servidor en Next.js (App Router) con autenticación SSR mediante @supabase/ssr y persistencia relacional en PostgreSQL.",
        "Estado del carrito, cantidades y selección de variantes gestionado en cliente con Zustand para respuestas instantáneas sin recargas.",
        "Panel de control con control de acceso por rol (Administrador y Empleado), diferenciando operaciones sobre pedidos, catálogo y configuración global.",
        "Generación determinística de mensajes estructurados para WhatsApp incluyendo código de pedido, detalle agrupado por categoría, variantes, total y punto de retiro.",
      ],
      decisions: [
        "Se diseñó un checkout directo hacia WhatsApp sincronizado con el registro del pedido en Supabase para adaptarse al flujo operativo real del cliente sin fricción de pasarelas externas.",
        "Se centralizó la configuración operativa (WhatsApp, puntos de retiro, horarios y correos autorizados por rol) en base de datos para que el negocio pueda autogestionarse sin despliegues.",
        "Se optimizaron consultas, rendimiento de carga y SEO técnico para la puesta en producción.",
      ],
      isPrivateCodebase: true,
      image: {
        src: "/projects/viandas/01-landing.webp",
        alt: "Portada pública de la plataforma Viandas mostrando modalidad de pedidos, pagos y retiros",
        caption: "Portada pública y modalidad del servicio",
      },
      gallery: [
        {
          src: "/projects/viandas/01-landing.webp",
          alt: "Portada pública de la plataforma Viandas mostrando modalidad de pedidos, pagos y retiros",
          caption: "Portada pública y explicación del servicio",
        },
        {
          src: "/projects/viandas/02-menu.webp",
          alt: "Catálogo de Viandas organizado por categorías Calientes y Congelados con selector de vista lista y mosaico",
          caption: "Catálogo por categorías con vista Lista y Mosaico",
        },
        {
          src: "/projects/viandas/03-variants.webp",
          alt: "Modal de selección de variantes para un menú con múltiples opciones de platos",
          caption: "Selector de variantes por producto",
        },
        {
          src: "/projects/viandas/04-cart.webp",
          alt: "Modal de carrito mostrando resumen de productos, variantes seleccionadas, total y botón Pedir por WhatsApp",
          caption: "Carrito interactivo con Zustand y checkout a WhatsApp",
        },
        {
          src: "/projects/viandas/08-whatsapp.webp",
          alt: "Mensaje de WhatsApp generado automáticamente con código de pedido, detalle por categoría, total y punto de retiro",
          caption: "Mensaje estructurado autogenerado para WhatsApp",
        },
        {
          src: "/projects/viandas/05-orders.webp",
          alt: "Panel administrativo de pedidos con búsqueda global, filtros por estado, detalle de variantes y totales",
          caption: "Panel Admin — Gestión y búsqueda de pedidos",
        },
        {
          src: "/projects/viandas/06-products.webp",
          alt: "Panel administrativo de productos agrupados por categoría con cantidad de variantes, estado y acciones ABM",
          caption: "Panel Admin — ABM de productos, variantes y categorías",
        },
        {
          src: "/projects/viandas/07-config.webp",
          alt: "Panel de configuración con teléfono de WhatsApp, correos de Administrador y Empleado, y puntos de retiro",
          caption: "Panel Admin — Roles de acceso y puntos de retiro",
        },
      ],
    },
    {
      id: "sigri",
      index: "03",
      featured: true,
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
      index: "04",
      featured: false,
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
      featured: true,
      wide: true,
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
      id: "viandas",
      index: "02",
      featured: true,
      title: "Viandas – Ordering & Management Platform",
      subtitle: "WhatsApp-checkout storefront & role-based admin backoffice",
      context: "Startup · Freelance Contract (2026)",
      role: "Sole Full Stack Developer",
      summary:
        "End-to-end online ordering platform featuring categorized menus with product variants, persistent cart, structured WhatsApp checkout, and a role-based admin dashboard.",
      overview:
        "Built end-to-end as the sole developer during a 1-month freelance engagement. Combines a conversion-focused public storefront (list/grid views, variant selection, and one-click WhatsApp checkout with unique order IDs) with a real-time backoffice to manage orders, products, categories, pickup points, and role permissions.",
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase (PostgreSQL)",
        "Zustand",
      ],
      architecture: [
        "Next.js App Router storefront and backoffice with SSR authentication via @supabase/ssr backed by PostgreSQL on Supabase.",
        "Client-side cart, quantities, and variant selection state managed with Zustand for instant updates without round-trip lag.",
        "Role-based access control (Admin and Employee views) separating order fulfillment, catalog CRUD, and global business settings.",
        "Deterministic WhatsApp order payload builder encoding order ID, category-grouped line items, selected variants, total, and pickup schedule.",
      ],
      decisions: [
        "Paired direct WhatsApp checkout with relational order logging in Supabase to match the client's real operational workflow without third-party payment friction.",
        "Moved operational configuration (WhatsApp contact, pickup points, schedules, and authorized role emails) into PostgreSQL so staff can self-manage without redeployments.",
        "Optimized asset loading, responsive UX, and technical SEO for production launch.",
      ],
      isPrivateCodebase: true,
      image: {
        src: "/projects/viandas/01-landing.webp",
        alt: "Viandas public storefront landing page explaining ordering workflow, payment, and pickup",
        caption: "Public storefront & service workflow",
      },
      gallery: [
        {
          src: "/projects/viandas/01-landing.webp",
          alt: "Viandas public storefront landing page explaining ordering workflow, payment, and pickup",
          caption: "Public storefront & service overview",
        },
        {
          src: "/projects/viandas/02-menu.webp",
          alt: "Viandas categorized menu showing Hot and Frozen sections with list and grid view toggles",
          caption: "Categorized menu with List & Grid toggles",
        },
        {
          src: "/projects/viandas/03-variants.webp",
          alt: "Product variant selection modal listing multiple meal options",
          caption: "Multi-option product variant picker",
        },
        {
          src: "/projects/viandas/04-cart.webp",
          alt: "Shopping cart modal displaying selected meal variants, quantities, total, and WhatsApp order button",
          caption: "Zustand-powered cart & WhatsApp checkout",
        },
        {
          src: "/projects/viandas/08-whatsapp.webp",
          alt: "Auto-generated structured WhatsApp order message showing order ID, category breakdown, total, and pickup point",
          caption: "Auto-generated structured WhatsApp order",
        },
        {
          src: "/projects/viandas/05-orders.webp",
          alt: "Admin orders dashboard with full-text search, status filters, variant breakdowns, and totals",
          caption: "Admin Panel — Orders management & filtering",
        },
        {
          src: "/projects/viandas/06-products.webp",
          alt: "Admin products table grouped by category with variant counts, active status, and CRUD controls",
          caption: "Admin Panel — Products, variants & categories CRUD",
        },
        {
          src: "/projects/viandas/07-config.webp",
          alt: "Admin settings screen for WhatsApp number, Admin/Employee role emails, and pickup locations",
          caption: "Admin Panel — Role access & pickup locations",
        },
      ],
    },
    {
      id: "sigri",
      index: "03",
      featured: true,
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
      index: "04",
      featured: false,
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
