import Link from 'next/link'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/projects'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="h-full overflow-hidden rounded-2xl border border-[#DDECEB] bg-white shadow-[0_10px_32px_rgba(16,43,45,0.07)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(16,43,45,0.12)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF7F6]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading={index < 3 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="project-cover-art flex h-full w-full flex-col justify-end p-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">NexaTech Networks</span>
            <span className="mt-2 text-2xl font-semibold uppercase tracking-tight text-white">{project.title}</span>
          </div>
        )}
        <span className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-full border border-white/30 bg-[#07262B]/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur sm:text-xs">
          {project.category}
        </span>
      </div>

      <div className="flex h-[255px] flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#087F7B]">
          <span>Project {project.index}</span>
          {project.year && <span className="text-[#647477]">{project.year}</span>}
        </div>

        <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-[#172B2D] sm:text-2xl">
          {project.title}
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#647477]">
          {project.summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#087F7B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#066965] sm:text-sm"
            >
              Visit Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {!project.externalOnly && (
            <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F7B] transition-colors hover:text-[#064E4B] sm:text-sm">
              Case Study <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
