import { projects } from "@/lib/data"
import type { Metadata } from "next"
import ProjectClientPage from "@/components/project-client-page"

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

export default async function ProjectPage({ params }: Props) {
  const id = (await params).id
  
  return <ProjectClientPage id={id} />
}
