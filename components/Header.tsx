"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Github, Menu, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"

export default function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string>("features")
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    if (menuOpen) document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [menuOpen])

  const handleThemeToggle = () => {
    const current = theme ?? "dark"
    setTheme(current === "dark" ? "light" : "dark")
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      // update hash without jumping
      history.replaceState(null, "", `#${id}`)
    } else {
      // fallback: navigate using location (works if on another route)
      window.location.hash = id
    }
  }

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setActive(id)
    scrollTo(id)
  }

  // Update active nav item based on scroll position
  useEffect(() => {
    const ids = ["features", "action", "versions", "get-started"]

    // Helper to observe sections and pick the most visible
    const observer = new IntersectionObserver(
      (entries) => {
        // Choose the entry with largest intersectionRatio that is intersecting
        let best: IntersectionObserverEntry | null = null
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry
          }
        })

        if (best) {
          const target = best.target as HTMLElement
          if (target && target.id) {
            const { id } = target
            // Keep in sync with current active state
            setActive((prev) => (prev === id ? prev : id))
            try {
              history.replaceState(null, "", `#${id}`)
            } catch (e) {
              // ignore history errors in some platforms
            }
          }
        }
      },
      {
        // rootMargin nudges the trigger so the section becomes active when
        // it reaches roughly the top third of the viewport.
        root: null,
        rootMargin: "0px 0px -60% 0px",
        threshold: [0.25, 0.5, 0.75],
      }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  if (!mounted) return null

  return (
    <header className="fixed top-6 left-0 right-0 z-50 pointer-events-none">
      <div className="container mx-auto px-4 relative z-20 pointer-events-auto">
        {/* Centered pill navbar */}
        <nav className="relative mx-auto max-w-4xl bg-background/80 dark:bg-[#0b1020]/85 border border-border/40 rounded-full px-4 py-2 flex items-center justify-between shadow-2xl shadow-black/10 backdrop-blur-md">
          {/* Left - logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white dark:bg-[#07070b] flex items-center justify-center shadow-md ring-1 ring-border/30">
              <Image src="/S3DuckyLogo.png" alt="S3Ducky" width={24} height={24} className="object-contain" />
            </div>
          </div>

          {/* Center - links */}
          <ul className="hidden md:flex items-center gap-8 px-4">
            <li>
              <a
                href="#features"
                onClick={(e) => handleNavClick(e, "features")}
                className={`nav-link text-sm ${active === "features" ? "active text-foreground font-semibold" : "text-muted-foreground"} hover:text-foreground transition-colors duration-200`}
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#action"
                onClick={(e) => handleNavClick(e, "action")}
                className={`nav-link text-sm ${active === "action" ? "active text-foreground font-semibold" : "text-muted-foreground"} hover:text-foreground transition-colors duration-200`}
              >
                Action
              </a>
            </li>
            <li>
              <a
                href="#versions"
                onClick={(e) => handleNavClick(e, "versions")}
                className={`nav-link text-sm ${active === "versions" ? "active text-foreground font-semibold" : "text-muted-foreground"} hover:text-foreground transition-colors duration-200`}
              >
                Version
              </a>
            </li>
            <li>
              <a
                href="#get-started"
                onClick={(e) => handleNavClick(e, "get-started")}
                className={`nav-link text-sm ${active === "get-started" ? "active text-foreground font-semibold" : "text-muted-foreground"} hover:text-foreground transition-colors duration-200`}
              >
                Get Started
              </a>
            </li>
          </ul>

          {/* Right - email chip + small actions */}
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild className="theme-transition bg-transparent border-2 border-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 hover:border-blue-500/70 hover:shadow-lg hover:shadow-blue-500/25 group relative overflow-hidden">
              <a href="https://github.com/s3ducky" target="_blank" rel="noopener noreferrer" className="flex items-center relative z-10 px-3 py-2 rounded-full">
                <Github className="w-4 h-4 mr-2 group-hover:animate-pulse transition-all duration-300" />
                <span className="text-sm">GitHub</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
              </a>
            </Button>

            {/* Theme toggle (desktop) */}
            <button
              aria-label="Toggle theme"
              onClick={handleThemeToggle}
              className="hidden md:inline-flex p-2 rounded-full hover:bg-background/60 dark:hover:bg-white/5 transition-colors"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-muted-foreground" /> : <Moon className="w-5 h-5 text-muted-foreground" />}
            </button>

            {/* Mobile menu button */}
            <button
              ref={menuButtonRef}
              aria-label="Open menu"
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((s) => !s)}
              className="md:hidden p-2 rounded-full hover:bg-background/60 dark:hover:bg-white/5 transition-colors"
            >
              <Menu className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Mobile popover */}
          <div
            id="mobile-menu"
            ref={menuRef}
            className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 w-11/12 bg-background/95 dark:bg-[#071025]/95 border border-border/40 rounded-xl p-3 shadow-lg mobile-popover ${menuOpen ? "open" : "closed"} md:hidden`}
          >
            <ul role="menu" aria-orientation="vertical" className="flex flex-col gap-2">
              <li role="none">
                <a
                  href="#features"
                  role="menuitem"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive("features")
                    setMenuOpen(false)
                    scrollTo("features")
                    menuButtonRef.current?.focus()
                  }}
                  className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-background/50 hover:text-foreground transition-colors"
                >
                  Features
                </a>
              </li>
              <li role="none">
                <a
                  href="#action"
                  role="menuitem"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive("action")
                    setMenuOpen(false)
                    scrollTo("action")
                    menuButtonRef.current?.focus()
                  }}
                  className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-background/50 hover:text-foreground transition-colors"
                >
                  Action
                </a>
              </li>
              <li role="none">
                <a
                  href="#versions"
                  role="menuitem"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive("versions")
                    setMenuOpen(false)
                    scrollTo("versions")
                    menuButtonRef.current?.focus()
                  }}
                  className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-background/50 hover:text-foreground transition-colors"
                >
                  Version
                </a>
              </li>
              <li role="none">
                <a
                  href="#get-started"
                  role="menuitem"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive("get-started")
                    setMenuOpen(false)
                    scrollTo("get-started")
                    menuButtonRef.current?.focus()
                  }}
                  className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-background/50 hover:text-foreground transition-colors"
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
} 