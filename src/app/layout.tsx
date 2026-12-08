import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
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
  metadataBase: new URL("https://joaquintakara.com"),
  title: {
    default: "Joaquín Takara — Full Stack Developer",
    template: "%s | Joaquín Takara",
  },
  description:
    "Full Stack Developer y Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN). Disponible para roles Full-Time.",
  openGraph: {
    title: "Joaquín Takara — Full Stack Developer",
    description:
      "Full Stack Developer · Estudiante Avanzado de Ingeniería en Sistemas de Información (UTN).",
    url: "https://joaquintakara.com",
    siteName: "Joaquín Takara",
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
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-foreground selection:text-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
