
'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ProjectCard } from './project-card'
import { projects } from '@/lib/projects'

export function ProjectsTab() {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = container.current
    if (!el) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    const ctx = gsap.context(() => {
      // Heading character reveal
      const chars = el.querySelectorAll('[data-char]')

      gsap.fromTo(
        chars,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.035,
          delay: 0.1,
        }
      )

    }, el)

    return () => ctx.revert()
  }, [])

  const heading = 'PROJECTS'

  return (
    <div
      ref={container}
      className="relative z-20 min-h-screen overflow-x-clip"
      style={{
        backgroundColor: '#F1FAFA',
        color: '#07262B',
      }}
    >
      {/* Header */}
      <div className="relative px-5 pb-10 pt-28 sm:px-8 md:pb-14 md:pt-36 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[35vh] w-[45vw] opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 100% 0%, rgba(54,203,200,0.3) 0%, transparent 70%)',
            filter: 'blur(45px)',
          }}
        />

        <div className="relative">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
              style={{
                borderColor: 'rgba(10,124,121,0.25)',
                backgroundColor: 'rgba(54,203,200,0.12)',
                color: '#0A7C79',
              }}
            >
              Our Portfolio
            </span>

            <span
              className="text-xs font-medium uppercase tracking-[0.16em]"
              style={{ color: 'rgba(7,38,43,0.55)' }}
            >
              {projects.length} Selected Projects
            </span>
          </div>

          <div className="flex items-start gap-3 overflow-hidden">
            <h1
              className="flex font-sans font-extrabold uppercase leading-[0.9] tracking-[-0.07em]"
              style={{
                fontSize: 'clamp(3.5rem, 12vw, 9rem)',
                color: '#07262B',
              }}
            >
              {heading.split('').map((char, i) => (
                <span
                  key={i}
                  data-char
                  className="inline-block"
                >
                  {char}
                </span>
              ))}
            </h1>

            <span
              className="mt-2 rounded-full px-3 py-1.5 text-sm font-bold sm:mt-4 md:mt-6"
              style={{
                backgroundColor: '#D5F1F0',
                color: '#0A7C79',
              }}
            >
              {projects.length}
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p
              className="max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: 'rgba(7,38,43,0.68)' }}
            >
              Explore our selected work, where technology, creativity
              and thoughtful design come together to solve real-world
              challenges.
            </p>

            <span
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: '#0A7C79' }}
            >
              Open any project website directly
            </span>
          </div>

          <div
            className="mt-8 h-px w-full"
            style={{ backgroundColor: 'rgba(7,38,43,0.14)' }}
          />
        </div>
      </div>

      {/* Project card grid */}
      <div className="px-5 pb-24 sm:px-8 md:pb-32 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
