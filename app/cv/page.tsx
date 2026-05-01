import CVPage from "@/components/cv-page"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "CV Abel Dotonou",
  description: "Curriculum Vitae professionnel de Abel Dotonou, Développeur Full-stack & Entrepreneur.",
}

export default function Page() {
  return <CVPage />
}
