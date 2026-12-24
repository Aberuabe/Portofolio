"use client"

import { motion } from "framer-motion"
import { Code2, Database, ShieldCheck, Calculator, CheckCircle2 } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

const skills = [
  {
    icon: Code2,
    title: "Frontend & UI",
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    icon: Database,
    title: "Backend & FinTech APIs",
    color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  {
    icon: ShieldCheck,
    title: "QA & Technical Support",
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    icon: Calculator,
    title: "Accounting, IoT & Ops",
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  },
]

const technologies = [
  { name: "React" },
  { name: "Next.js 15" },
  { name: "TypeScript" },
  { name: "Python" },
  { name: "Django" },
  { name: "Node.js" },
  { name: "Express" },
  { name: "PostgreSQL" },
  { name: "Drizzle ORM" },
  { name: "Playwright" },
  { name: "Postman / DevTools" },
  { name: "FedaPay / Mobile Money" },
  { name: "ESP32 / IoT" },
  { name: "Tailwind CSS" },
  { name: "Docker" },
  { name: "Git & Linux" },
]

export function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                {t.about.title} — <span className="text-primary">{t.about.subtitle}</span>
              </h2>
              <div className="h-1 w-20 bg-primary rounded-full" />
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>{t.about.description1}</p>
              <p>{t.about.description2}</p>
              
              <ul className="space-y-3 pt-4">
                {[t.about.bullet1, t.about.bullet2, t.about.bullet3, t.about.bullet4].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group bg-card ${skill.color}`}
              >
                <skill.icon className="h-10 w-10 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2 text-foreground">{skill.title}</h3>
                <p className="text-sm opacity-80 leading-relaxed text-muted-foreground">
                  {index === 0 && t.about.card_frontend}
                  {index === 1 && t.about.card_backend}
                  {index === 2 && t.about.card_design}
                  {index === 3 && t.about.card_devops}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 pt-12 border-t border-border"
        >
          <h3 className="text-center text-sm font-mono font-bold tracking-widest uppercase text-muted-foreground mb-12">
            {t.about.stack_title}
          </h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-5 py-2.5 rounded-full bg-secondary/50 border border-border text-sm md:text-base font-medium hover:border-primary hover:text-primary transition-all cursor-default"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
