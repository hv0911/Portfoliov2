"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions: IntersectionObserverInit = {
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Handle hash-based scroll after cross-page navigation (e.g. /resume -> /#projects)
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const hash = window.location.hash.slice(1);
      // Poll until the target section is rendered (server components may take time)
      let attempts = 0;
      const maxAttempts = 60; // 60 * 50ms = 3s max
      const interval = setInterval(() => {
        const element = document.getElementById(hash);
        attempts++;
        if (element) {
          clearInterval(interval);
          element.scrollIntoView({ behavior: "smooth" });
        } else if (attempts >= maxAttempts) {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const hash = href.slice(2);
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState({}, "", `/#${hash}`);
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "glass border-b border-border/50 shadow-lg shadow-black/10"
          : "bg-transparent"
      )}
    >
      <Container>
        <nav
          className="flex h-16 items-center justify-between"
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 text-sm font-semibold tracking-tight transition-colors hover:text-accent"
            aria-label="Harsh Verma — Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {siteConfig.navigation.map((item) => {
              const isHashLink = item.href.startsWith("/#");
              const hash = isHashLink ? item.href.slice(2) : "";
              const isActive = isHashLink && activeSection === hash;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "relative rounded-md px-3 py-2 text-sm transition-colors block",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                    <AnimatePresence>
                      {isActive && pathname === "/" && (
                        <motion.span
                          layoutId="activeSection"
                          className="absolute inset-0 -z-10 rounded-md bg-muted"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Button
              variant="accent"
              size="sm"
              asChild
              className="hidden md:inline-flex cursor-pointer"
            >
              <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")}>
                Get in Touch
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] pt-12">
                <nav aria-label="Mobile navigation">
                  <ul className="flex flex-col gap-1" role="list">
                    {siteConfig.navigation.map((item) => {
                      const isHashLink = item.href.startsWith("/#");
                      const hash = isHashLink ? item.href.slice(2) : "";
                      const isActive = isHashLink && activeSection === hash && pathname === "/";

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className={cn(
                              "block rounded-lg px-4 py-3 text-base transition-colors",
                              isActive
                                ? "bg-accent/10 text-accent"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                    <li className="mt-4 px-4">
                      <Button
                        variant="accent"
                        className="w-full cursor-pointer"
                        asChild
                      >
                        <Link href="/#contact" onClick={(e) => handleNavClick(e, "/#contact")}>
                          Get in Touch
                        </Link>
                      </Button>
                    </li>
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </Container>
    </motion.header>
  );
}
