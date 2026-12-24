"use client"

import { Mail, Phone, MapPin, Linkedin, Github, Printer, ArrowLeft, Languages } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { projects, translations, type Locale } from "@/lib/data"
import { useLanguage } from "@/context/language-context"

export default function CVPage() {
  const { locale, setLocale } = useLanguage()
  const t = translations[locale as Locale]

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 print:p-0 print:bg-white">
      <div className="max-w-4xl mx-auto space-y-8 print:space-y-6">
        
        {/* Actions - Hidden when printing */}
        <div className="flex justify-between items-center print:hidden">
          <Button asChild variant="ghost" size="sm" className="gap-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              {t.cv.back}
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setLocale(locale === "fr" ? "en" : "fr")}
              variant="ghost"
              size="sm"
              className="gap-1.5"
            >
              <Languages className="h-4 w-4" />
              {locale === "fr" ? "EN" : "FR"}
            </Button>
            <Button onClick={handlePrint} variant="outline" size="sm" className="gap-2">
              <Printer className="h-4 w-4" />
              {t.cv.print}
            </Button>
          </div>
        </div>

        {/* CV Header */}
        <header className="border-b pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:pb-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground print:text-black">Abel Jesugo Dotonou</h1>
            <p className="text-lg md:text-xl text-primary font-medium mt-1 tracking-wide print:text-black">
              {t.cv.role_subtitle}
            </p>
            <div className="flex flex-wrap gap-4 mt-4 text-muted-foreground print:text-gray-600">
              <div className="flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                <a href="mailto:dotonouabel@gmail.com" className="hover:underline text-sm">dotonouabel@gmail.com</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+229 01 67 75 00 83</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{t.contact.location_value}</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-primary font-mono font-bold">
              Portfolio Digital : <a href="https://portofolio-mxxn.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline">portofolio-mxxn.vercel.app</a>
            </div>
          </div>
          <div className="flex gap-3 print:hidden">
            <a href="https://www.linkedin.com/in/abel-dotonou-395430a3" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://github.com/Aberuabe" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </header>

        {/* CSS to hide browser headers and footers when printing */}
        <style jsx global>{`
          @media print {
            @page {
              margin: 0;
            }
            body {
              margin: 1.6cm;
            }
            header, footer, nav {
              /* Ensure custom UI headers/footers don't conflict, 
                 though we only have one main header in CVPage */
            }
          }
        `}</style>

        {/* Profile Summary */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.profile_title}</h2>
          <p className="text-muted-foreground leading-relaxed print:text-black print:text-sm">
            {t.cv.profile_desc}
          </p>
        </section>

        <div className="grid md:grid-cols-3 gap-8 pt-4">
          
          {/* Main Content (Projects & Operational Experience) */}
          <div className="md:col-span-2 space-y-10">
            <section className="space-y-6">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.achievements_title}</h2>
              
              <div className="space-y-7">
                {projects.map((project) => (
                  <div key={project.id} className="space-y-2.5">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-xl print:text-black print:text-base">{project.title}</h3>
                      <span className="text-xs font-mono text-muted-foreground uppercase">{project.category}</span>
                    </div>
                    <p className="text-sm text-muted-foreground print:text-black leading-relaxed">
                      {project.description[locale as Locale]}
                    </p>
                    <div className="space-y-2">
                      <p className="text-[11px] font-bold text-primary print:text-black uppercase tracking-widest">{t.cv.impact_label}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-primary/20 pl-4 print:text-black print:text-xs italic">
                        {project.caseStudy[locale as Locale].solution}
                      </p>
                      <p className="text-sm font-semibold text-foreground print:text-black print:text-xs flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary print:bg-black" />
                        {project.caseStudy[locale as Locale].result}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] bg-secondary/30 print:border-gray-300 print:text-black">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.experience_title}</h2>
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-bold text-base print:text-black">{t.cv.experience_qa_title}</h3>
                  <p className="text-sm text-muted-foreground print:text-black leading-relaxed">{t.cv.experience_qa_desc}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-base print:text-black">{t.cv.experience_domoya_title}</h3>
                  <p className="text-sm text-muted-foreground print:text-black leading-relaxed">{t.cv.experience_domoya_desc}</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-base print:text-black">{t.cv.experience_comm_title}</h3>
                  <p className="text-sm text-muted-foreground print:text-black leading-relaxed">{t.cv.experience_comm_desc}</p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar (Skills, Education, Certifications, Languages) */}
          <div className="space-y-7">
            <section className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.skills_title}</h2>
              <div className="space-y-3.5">
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{t.cv.skills_frontend}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["React", "Next.js 15", "TypeScript", "Tailwind CSS", "Bootstrap", "Three.js"].map(s => (
                      <Badge key={s} variant="outline" className="text-[11px] border-primary/20 print:text-black">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{t.cv.skills_backend}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "Django", "Node.js", "Express", "PostgreSQL", "Drizzle ORM", "MongoDB", "SQLite", "REST APIs"].map(s => (
                      <Badge key={s} variant="outline" className="text-[11px] border-primary/20 print:text-black">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{t.cv.skills_qa}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Manual & Exploratory QA", "Playwright", "Postman / cURL", "Chrome DevTools", "Real Payment & KYC QA", "AI/LLM Eval", "L1/L2 Support (FR/EN)"].map(s => (
                      <Badge key={s} variant="outline" className="text-[11px] border-primary/20 print:text-black">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{t.cv.skills_tools}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["FedaPay API", "MTN/Moov MoMo", "ESP32 / PZEM / MQTT", "Python Automation", "Git", "Docker", "Linux", "Vercel"].map(s => (
                      <Badge key={s} variant="outline" className="text-[11px] border-primary/20 print:text-black">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-1.5">{t.cv.skills_ops}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {t.cv.ops_badges.map(s => (
                      <Badge key={s} variant="outline" className="text-[11px] border-primary/20 print:text-black">{s}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.education_title}</h2>
              <div className="space-y-3.5">
                <div>
                  <h4 className="font-bold text-sm print:text-black">{t.cv.education_degree}</h4>
                  <p className="text-xs text-muted-foreground print:text-black">{t.cv.education_school}</p>
                </div>
                <div>
                  <h4 className="font-bold text-sm print:text-black">{t.cv.education_accounting}</h4>
                  <p className="text-xs text-muted-foreground print:text-black">{t.cv.education_accounting_school}</p>
                </div>
                <div>
                  <h4 className="font-bold text-sm print:text-black">{t.cv.education_self_title}</h4>
                  <p className="text-xs text-muted-foreground print:text-black">{t.cv.education_self}</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.certifications_title}</h2>
              <ul className="space-y-1.5 text-xs text-muted-foreground print:text-black">
                {t.cv.certifications_list.map((cert, idx) => (
                  <li key={idx}>• {cert}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-widest text-primary border-l-4 border-primary pl-3">{t.cv.languages_title}</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-sm print:text-xs">
                  <span className="font-medium print:text-black">{t.cv.lang_fr}</span>
                  <span className="text-muted-foreground">{t.cv.lang_fr_level}</span>
                </div>
                <div className="flex justify-between text-sm print:text-xs">
                  <span className="font-medium print:text-black">{t.cv.lang_en}</span>
                  <span className="text-muted-foreground">{t.cv.lang_en_level}</span>
                </div>
                <div className="flex justify-between text-sm print:text-xs">
                  <span className="font-medium print:text-black">{t.cv.lang_local_1}</span>
                  <span className="text-muted-foreground">{t.cv.lang_local_1_level}</span>
                </div>
                <div className="flex justify-between text-sm print:text-xs">
                  <span className="font-medium print:text-black">{t.cv.lang_local_2}</span>
                  <span className="text-muted-foreground">{t.cv.lang_local_2_level}</span>
                </div>
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t print:hidden">
              <p className="text-[10px] text-muted-foreground text-center italic">
                {t.cv.footer_note}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
