"use client"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Lock, MessageCircle } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { projects, GITHUB_ACCESS_CODE } from "@/lib/data"
import { useTranslation } from "@/hooks/use-translation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import type { Metadata } from "next"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = (await params).id
  const project = projects.find((p) => p.id === id)
  
  return {
    title: project ? `Abel Dotonou | ${project.title}` : "Projet non trouvé",
    description: project ? project.description.fr : "Étude de cas détaillée.",
  }
}

export default function ProjectPage() {
  const { id } = useParams()
  const router = useRouter()
  const { t, locale } = useTranslation()
  
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [accessCode, setAccessCode] = useState("")

  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Projet non trouvé</p>
      </div>
    )
  }

  const content = project.caseStudy[locale]

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (accessCode === GITHUB_ACCESS_CODE) {
      window.open(project.github, "_blank", "noopener,noreferrer")
      setIsAuthDialogOpen(false)
      setAccessCode("")
      toast.success("Accès autorisé")
    } else {
      toast.error(t.projects.wrong_code)
    }
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />
      
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="ghost"
              className="mb-8 group rounded-full hover:bg-primary/5"
              onClick={() => router.back()}
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              {t.caseStudy.back}
            </Button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {locale === "fr" ? "Étude de Cas" : "Case Study"} : {project.category}
                </span>
                <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-balance leading-tight">
                  {project.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-4 py-1.5 text-sm font-medium bg-secondary/50 backdrop-blur-sm border border-border rounded-xl">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 shadow-xl shadow-primary/20 gap-2"
                  onClick={() => setIsAuthDialogOpen(true)}
                >
                  <Github className="h-5 w-5" />
                  {locale === "fr" ? "Code Source" : "Source Code"}
                  <Lock className="h-4 w-4 opacity-50" />
                </Button>
                {project.demo && (
                  <Button size="lg" variant="outline" className="rounded-full px-8 border-2" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-5 w-5" />
                      Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden mb-20 border border-white/10 shadow-2xl shadow-primary/10">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>

            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-8 space-y-20">
                {/* Problem */}
                <section className="space-y-6">
                  <div className="inline-flex items-center gap-2 text-primary font-mono text-sm font-bold tracking-widest uppercase">
                    <span className="h-px w-8 bg-primary" />
                    {t.caseStudy.problem}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                    {t.caseStudy.problem_title}
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {content.problem}
                  </p>
                </section>

                {/* Solution */}
                <section className="space-y-6">
                  <div className="inline-flex items-center gap-2 text-blue-500 font-mono text-sm font-bold tracking-widest uppercase">
                    <span className="h-px w-8 bg-blue-500" />
                    {t.caseStudy.solution}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                    {t.caseStudy.solution_title}
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.solution}
                  </p>
                </section>
              </div>

              <aside className="lg:col-span-4 space-y-8">
                {/* Result Highlight Card */}
                <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 space-y-6 sticky top-32">
                  <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold">{t.caseStudy.result}</h3>
                  <p className="text-lg font-medium leading-relaxed opacity-90 italic">
                    &quot;{content.result}&quot;
                  </p>
                  
                  <div className="pt-6 border-t border-primary/10">
                    <p className="text-sm font-medium text-muted-foreground mb-4">
                      {t.caseStudy.similar_project}
                    </p>
                    <Button className="w-full rounded-2xl gap-2" variant="secondary" asChild>
                      <a href="https://wa.me/22967750083">
                        <MessageCircle className="h-4 w-4" />
                        {t.caseStudy.start_discussion}
                      </a>
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />

      {/* Access Code Dialog */}
      <Dialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl border-border shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Lock className="h-6 w-6 text-primary" />
              {t.projects.code_protected}
            </DialogTitle>
            <DialogDescription className="text-base pt-2">
              {t.projects.enter_code}
              <span className="block mt-2 font-semibold text-primary">
                {t.projects.contact_for_code}
              </span>
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleVerifyCode} className="space-y-6 pt-4">
            <Input
              type="password"
              placeholder="••••••••"
              className="h-12 text-lg rounded-xl bg-background/50"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              autoFocus
            />
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <Button type="button" variant="ghost" className="rounded-xl" onClick={() => setIsAuthDialogOpen(false)}>
                {locale === "fr" ? "Annuler" : "Cancel"}
              </Button>
              <Button type="submit" className="rounded-xl px-8 h-12 text-base font-bold shadow-lg shadow-primary/20">
                {locale === "fr" ? "Valider et Accéder" : "Validate & Access"}
              </Button>
            </div>
          </form>
          <div className="mt-4 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-3">
            <MessageCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {locale === "fr" 
                ? "Pour des raisons de confidentialité, certains dépôts nécessitent une autorisation. Envoyez-moi un message sur WhatsApp ou par email." 
                : "For confidentiality reasons, some repositories require authorization. Send me a message on WhatsApp or via email."}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
