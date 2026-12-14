"use client";

import * as React from "react";
import { Download, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "cn";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SITE_INFO } from "@/data/content";

export function Navbar() {
  const { locale, content, toggleLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const { nav } = content;
  const cv = SITE_INFO.cv[locale];

  const handleToggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-sm"
      >
        {nav.skipToContent}
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <a
            href="#top"
            aria-label={nav.brandAriaLabel}
            className="group inline-flex min-w-0 items-center gap-2 rounded-md py-1 text-sm font-medium tracking-tight text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5"
          >
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-muted/60 font-mono text-[11px] font-semibold text-foreground transition-colors group-hover:border-foreground/30">
              {SITE_INFO.monogram}
            </span>
            <span className="truncate">{SITE_INFO.name}</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={nav.navAriaLabel}
            className="hidden items-center gap-1 md:flex"
          >
            {nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            {/* Language toggle */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={toggleLocale}
                    aria-label={nav.languageToggleAriaLabel}
                    className="h-8 gap-1 px-2 font-mono text-xs"
                  >
                    <span
                      className={cn(
                        locale === "es"
                          ? "font-semibold text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      ES
                    </span>
                    <span aria-hidden="true" className="text-border">
                      /
                    </span>
                    <span
                      className={cn(
                        locale === "en"
                          ? "font-semibold text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      EN
                    </span>
                  </Button>
                }
              />
              <TooltipContent side="bottom">
                {nav.languageToggleTooltip}
              </TooltipContent>
            </Tooltip>

            {/* Theme toggle */}
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleToggleTheme}
                    aria-label={nav.themeToggleAriaLabel}
                  >
                    <Sun
                      className="hidden size-4 dark:block"
                      aria-hidden="true"
                    />
                    <Moon
                      className="block size-4 dark:hidden"
                      aria-hidden="true"
                    />
                  </Button>
                }
              />
              <TooltipContent side="bottom">
                {nav.themeToggleTooltip}
              </TooltipContent>
            </Tooltip>

            <Separator
              orientation="vertical"
              className="mx-1 hidden h-4 data-vertical:self-center sm:block"
            />

            {/* CV download CTA (desktop & tablet) */}
            <a
              href={cv.path}
              download={cv.fileName}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={nav.cvAriaLabel}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "hidden h-8 gap-1.5 px-3 font-mono text-xs sm:inline-flex"
              )}
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>{nav.cvLabel}</span>
            </a>

            {/* Mobile menu trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={nav.menuOpenAriaLabel}
                    className="md:hidden"
                  >
                    <Menu className="size-4" aria-hidden="true" />
                  </Button>
                }
              />

              <SheetContent
                side="right"
                className="data-[side=right]:w-[85vw] data-[side=right]:max-w-[320px]"
              >
                <SheetHeader className="border-b border-border/80 pb-4">
                  <SheetTitle className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {nav.menuTitle}
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    {nav.menuDescription}
                  </SheetDescription>
                </SheetHeader>

                <nav
                  aria-label={nav.navAriaLabel}
                  className="flex flex-col gap-1 px-4 py-2"
                >
                  {nav.items.map((item, index) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-muted-foreground/70"
                      >
                        0{index + 1}
                      </span>
                    </a>
                  ))}
                </nav>

                <SheetFooter className="border-t border-border/80 pt-4">
                  <a
                    href={cv.path}
                    download={cv.fileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={nav.cvAriaLabel}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      buttonVariants({ variant: "default", size: "default" }),
                      "w-full gap-2 font-mono text-xs"
                    )}
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>{nav.cvDownloadLabel}</span>
                  </a>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
