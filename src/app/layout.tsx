import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/layout/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE_INFO } from "@/data/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: `${SITE_INFO.name} — Full Stack Developer`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "Full Stack Developer y Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN). Disponible para roles Full-Time.",
  openGraph: {
    title: `${SITE_INFO.name} — Full Stack Developer`,
    description:
      "Full Stack Developer · Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN).",
    url: SITE_INFO.url,
    siteName: SITE_INFO.name,
    type: "website",
    locale: "es_AR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="flex min-h-full flex-col overflow-x-clip bg-background text-foreground selection:bg-foreground selection:text-background"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <TooltipProvider>
              <Navbar />
              <main id="main-content" className="flex flex-1 flex-col">
                {children}
              </main>
              <Footer />
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
