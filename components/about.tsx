"use client"

import { motion } from "framer-motion"
import { Code2, Database, Palette, Rocket } from "lucide-react"

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    description: "React, Next.js, TypeScript, Tailwind CSS, Bootstrap",
  },
  {
    icon: Database,
    title: "Backend",
    description: "Node.js, Express, Django, PostgreSQL",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Figma, UI/UX, Responsive Design",
  },
  {
    icon: Rocket,
    title: "Outils",
    description: "Git, Docker, Vercel, AWS",
  },
]

const technologies = [
  { name: "React", color: "text-[#61DAFB]" },
  { name: "Next.js", color: "text-foreground" },
  { name: "TypeScript", color: "text-[#3178C6]" },
  { name: "Node.js", color: "text-[#339933]" },
  { name: "Django", color: "text-[#10B981]" },
  { name: "Tailwind", color: "text-[#06B6D4]" },
  { name: "Bootstrap", color: "text-[#7952B3]" },
  { name: "PostgreSQL", color: "text-[#4169E1]" },
  { name: "Git", color: "text-[#F05032]" },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">À Propos</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Passionné par la création d&apos;expériences web exceptionnelles
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              Je suis un développeur web full-stack passionné par la création d&apos;applications web modernes et
              performantes. Avec plusieurs années d&apos;expérience, je me spécialise dans le développement d&apos;interfaces
              utilisateur intuitives et de solutions backend robustes.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Mon approche combine créativité et rigueur technique pour transformer des idées en produits digitaux de
              qualité. Je suis constamment à l&apos;affût des nouvelles technologies et des meilleures pratiques du
              développement web.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              En tant qu&apos;entrepreneur digital, j&apos;aide également les entreprises à développer leur présence en ligne et à
              optimiser leurs processus grâce à des solutions technologiques sur mesure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors group"
              >
                <skill.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">{skill.title}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-xl md:text-2xl font-semibold mb-8">Technologies & Outils</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className={`px-4 py-2 bg-card rounded-lg border border-border font-mono text-sm md:text-base font-medium ${tech.color} hover:border-primary/50 transition-colors cursor-default`}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
