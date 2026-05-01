"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X, Languages, FileUser } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { useLanguage } from "@/context/language-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { locale, setLocale } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // Height of header
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
      setIsMobileMenuOpen(false)
    }
  }

  const [hovered, setHovered] = useState<string | null>(null)

  const navItems = [
    { label: locale === "fr" ? "Accueil" : "Home", id: "hero", type: "scroll" },
    { label: locale === "fr" ? "Projets" : "Projects", id: "projects", type: "scroll" },
    { label: locale === "fr" ? "À propos" : "About", id: "about", type: "scroll" },
    { label: locale === "fr" ? "CV" : "CV", id: "cv", type: "link", path: "/cv" },
    { label: locale === "fr" ? "Contact" : "Contact", id: "contact", type: "scroll" },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-bold cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <span className="text-foreground">Abel</span>
            <span className="text-primary">.</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <nav className="flex items-center gap-8 mr-4" onMouseLeave={() => setHovered(null)}>
              {navItems.map((item) => (
                item.type === "scroll" ? (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => scrollToSection(item.id)}
                    onMouseEnter={() => setHovered(item.id)}
                    className="relative text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium"
                  >
                    {item.label}
                    {hovered === item.id && (
                      <motion.div
                        className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-primary"
                        layoutId="underline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </motion.button>
                ) : (
                  <Link
                    key={item.id}
                    href={item.path!}
                    onMouseEnter={() => setHovered(item.id)}
                    className="relative text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium flex items-center gap-1.5"
                  >
                    {item.id === "cv" && <FileUser className="h-4 w-4 text-primary" />}
                    {item.label}
                    {hovered === item.id && (
                      <motion.div
                        className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-primary"
                        layoutId="underline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </Link>
                )
              ))}
            </nav>
            
            <div className="flex items-center gap-2 border-l pl-4 border-border">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 rounded-full uppercase text-xs font-bold">
                    <Languages className="h-4 w-4" />
                    {locale}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setLocale("fr")}>Français</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLocale("en")}>English</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ModeToggle />
            </div>
          </div>

          {/* Mobile Menu Button & Toggle */}
          <div className="flex items-center gap-1 md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Languages className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLocale("fr")}>Français</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLocale("en")}>English</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ModeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="ml-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-border bg-background"
          >
            {navItems.map((item) => (
              item.type === "scroll" ? (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-3 px-4 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-md"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.id}
                  href={item.path!}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 w-full text-left py-3 px-4 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-md"
                >
                  {item.id === "cv" && <FileUser className="h-4 w-4 text-primary" />}
                  {item.label}
                </Link>
              )
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  )
}
