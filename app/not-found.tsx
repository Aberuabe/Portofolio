"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />
      
      <main className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="relative inline-block">
            <h1 className="text-9xl font-black text-primary/20">404</h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl md:text-5xl font-bold tracking-tight">Oups !</span>
            </div>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-semibold">Page non trouvée</h2>
          <p className="text-muted-foreground max-w-md mx-auto text-lg">
            La page que vous recherchez semble avoir disparu dans le cloud ou n&apos;a jamais existé.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
            <Button size="lg" className="rounded-full px-8 gap-2 shadow-lg shadow-primary/20" asChild>
              <Link href="/">
                <Home className="h-5 w-5" />
                Retour à l&apos;accueil
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 gap-2 border-2" onClick={() => window.history.back()}>
              <ArrowLeft className="h-5 w-5" />
              Page précédente
            </Button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
