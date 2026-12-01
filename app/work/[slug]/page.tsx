import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects, getProject } from '@/lib/projects'
import { CaseStudy } from '@/components/case-study'

export function generateStaticParams() {
  return projects.filter((p) => !p.externalOnly).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Project not found — NexaTech Networks' }
  return {
    title: `${project.title} — NexaTech Networks`,
    description: project.summary,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project || project.externalOnly) notFound()

  const caseStudies = projects.filter((p) => !p.externalOnly)
  const idx = caseStudies.findIndex((p) => p.slug === slug)
  const prev = caseStudies[(idx - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return <CaseStudy project={project} prev={prev} next={next} />
}
