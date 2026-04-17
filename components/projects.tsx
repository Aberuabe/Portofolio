"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, ArrowRight, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { projects, GITHUB_ACCESS_CODE } from "@/lib/data"
import { useTranslation } from "@/hooks/use-translation"
import NextLink from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

const categories = ["all", "fintech", "ecommerce", "webapp"] as const

export function Projects() {
  const [filter, setFilter] = useState<typeof categories[number]>("all")
  const { t, locale } = useTranslation()
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({})
  
  // State pour la protection du code
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [accessCode, setAccessCode] = useState("")
  const [pendingGithubUrl, setPendingGithubUrl] = useState("")

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  )

  const handleImageLoad = (id: string) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }))
  }

  const handleGithubClick = (url: string) => {
    setPendingGithubUrl(url)
    setIsAuthDialogOpen(true)
  }

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (accessCode === GITHUB_ACCESS_CODE) {
      window.open(pendingGithubUrl, "_blank", "noopener,noreferrer")
      setIsAuthDialogOpen(false)
      setAccessCode("")
      toast.success("Accès autorisé")
    } else {
      toast.error(t.projects.wrong_code)
    }
  }

  return (
    <section id="projects" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t.projects.title}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat)}
              className="rounded-full px-6 capitalize"
            >
              {t.projects[`filter_${cat}` as keyof typeof t.projects] || cat}
            </Button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="group h-full flex flex-col overflow-hidden border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                  <div className="relative overflow-hidden aspect-video bg-muted">
                    {!loadedImages[project.id] && (
                      <Skeleton className="absolute inset-0 z-10" />
                    )}
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className={`object-cover group-hover:scale-105 transition-transform duration-700 ${
                        loadedImages[project.id] ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => handleImageLoad(project.id)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <CardHeader className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-2 py-1 rounded">
                        {project.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl md:text-2xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base line-clamp-2 mt-2">
                      {project.description[locale]}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 text-[11px] font-medium bg-secondary text-secondary-foreground rounded-md border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex flex-col gap-3 pt-0">
                    <Button className="w-full rounded-xl group/btn" variant="outline" asChild>
                      <NextLink href={`/projects/${project.id}`}>
                        {t.projects.view_details}
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </NextLink>
                    </Button>
                    <div className="flex gap-2 w-full">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="flex-1 rounded-lg h-9 gap-2"
                        onClick={() => handleGithubClick(project.github)}
                      >
                        <Github className="h-4 w-4" />
                        Code
                        <Lock className="h-3 w-3 opacity-50" />
                      </Button>
                      {project.demo && (
                        <Button variant="ghost" size="sm" className="flex-1 rounded-lg h-9" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Access Code Dialog */}
      <Dialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              {t.projects.code_protected}
            </DialogTitle>
            <DialogDescription>
              {t.projects.enter_code}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleVerifyCode} className="space-y-4 pt-4">
            <Input
              type="password"
              placeholder="••••••••"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              autoFocus
            />
            <div className="flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={() => setIsAuthDialogOpen(false)}>
                Annuler
              </Button>
              <Button type="submit">
                Valider
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
