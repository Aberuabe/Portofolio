"use client"

import { motion } from "framer-motion"
import { Heart, Linkedin, MessageSquare, FileUser, Github } from "lucide-react"
import Link from "next/link"
import { useTranslation } from "@/hooks/use-translation"

export function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/Aberuabe", icon: Github, type: "external" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/abel-dotonou-395430a3", icon: Linkedin, type: "external" },
    { name: "WhatsApp", url: "https://wa.me/2290167750083", icon: MessageSquare, type: "external" },
    { name: "CV", url: "/cv", icon: FileUser, type: "internal" },
  ]

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-background/50 backdrop-blur-md">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-bold"
            >
              Abel<span className="text-primary">.</span>
            </motion.div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {t.footer.desc}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                link.type === "external" ? (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-all"
                    aria-label={link.name}
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    href={link.url}
                    className="p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-all"
                    aria-label={link.name}
                  >
                    <link.icon className="h-5 w-5" />
                  </Link>
                )
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center md:items-end gap-2"
            >
              <p className="text-xs text-muted-foreground">
                © {currentYear} — {t.footer.rights}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{t.footer.made_with}</span>
                <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" />
                <span>{t.footer.by}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}
