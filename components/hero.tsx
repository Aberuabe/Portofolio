"use client"

import { motion } from "framer-motion"
import { ArrowDown, Code, FileUser, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useTranslation } from "@/hooks/use-translation"

export function Hero() {
  const { t, locale } = useTranslation()

  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset
      window.scrollTo({ top: offsetPosition, behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-medium"
              >
                <Sparkles className="h-3 w-3 md:h-4 md:w-4" />
                <span>{t.hero.badge}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]"
              >
                {t.hero.title.includes("solutions digitales") ? (
                  t.hero.title.split("solutions digitales").map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">solutions digitales</span>}
                    </span>
                  ))
                ) : t.hero.title.includes("digital solutions") ? (
                  t.hero.title.split("digital solutions").map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">digital solutions</span>}
                    </span>
                  ))
                ) : t.hero.title}
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl sm:text-2xl md:text-3xl font-medium text-muted-foreground/80 text-balance"
              >
                {t.hero.subtitle}
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button size="lg" onClick={scrollToProjects} className="h-12 px-8 rounded-full text-base font-semibold group shadow-lg shadow-primary/20">
                {t.hero.cta_primary}
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 rounded-full text-base font-semibold border-2"
                onClick={() => {
                  const element = document.getElementById("contact")
                  if (element) element.scrollIntoView({ behavior: "smooth" })
                }}
              >
                {t.hero.cta_secondary}
              </Button>

              <Button asChild size="lg" variant="secondary" className="h-12 px-8 rounded-full text-base font-semibold border border-primary/20">
                <Link href="/cv" className="flex items-center gap-2">
                  <FileUser className="h-4 w-4" />
                  {locale === "fr" ? "Voir mon CV" : "View my CV"}
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
              
              {/* Spinning Orbits */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-primary/20 p-4"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-10 rounded-full border border-blue-500/20"
              >
                <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              </motion.div>

              {/* Main Card-like element */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute inset-20 rounded-3xl bg-card/40 backdrop-blur-xl border border-white/10 dark:border-white/5 shadow-2xl flex items-center justify-center overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <div className="relative z-10 text-center space-y-4">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                    <Code className="h-12 w-12" />
                  </div>
                  <div>
                    <p className="text-sm font-mono text-primary font-bold tracking-widest uppercase">Full-Stack</p>
                    <p className="text-xs text-muted-foreground mt-1">Innovation & Qualité</p>
                  </div>
                </div>
                
                {/* Floating Tags */}
                <div className="absolute top-4 left-4 p-2 rounded-lg bg-background/50 backdrop-blur-md border border-white/10 text-[10px] font-mono animate-bounce">
                  React
                </div>
                <div className="absolute bottom-12 right-4 p-2 rounded-lg bg-background/50 backdrop-blur-md border border-white/10 text-[10px] font-mono animate-bounce [animation-delay:1s]">
                  Django
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
