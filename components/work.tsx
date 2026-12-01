
'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import { projects } from '@/lib/projects'
import { Laptop } from '@/components/laptop'
import { Reveal } from '@/components/reveal'

export function Work() {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]')

      cards.forEach((card, index) => {
        if (index === cards.length - 1) return

        gsap.to(card, {
          scale: 0.99,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[index + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: 1,
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="work"
      className="relative overflow-clip py-24 md:py-32"
      style={{
        backgroundColor: 'var(--color-mist)',
        color: 'var(--color-ink)',
      }}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(10,124,121,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(10,124,121,0.055) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase"
              style={{
                borderColor: 'rgba(10,124,121,0.2)',
                backgroundColor: 'rgba(54,203,200,0.12)',
                color: 'var(--color-teal-deep)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Our Selected Work
            </div>

            <h2
              className="max-w-2xl font-sans text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl"
              style={{ color: 'var(--color-ink)' }}
            >
              Ideas transformed into{' '}
              <span
                className="font-serif font-normal italic"
                style={{ color: 'var(--color-teal-deep)' }}
              >
                real solutions.
              </span>
            </h2>
          </div>

          <p
            className="max-w-sm text-base leading-relaxed md:pb-2"
            style={{ color: 'var(--color-muted)' }}
          >
            Explore selected projects that bring together technology,
            thoughtful design and practical problem-solving.
          </p>
        </Reveal>
      </div>

      {/* Project cards */}
      <div
        ref={wrap}
        className="relative mx-auto mt-16 max-w-7xl px-5 md:mt-20 md:px-8"
      >
        {projects.map((project, index) => {
          const isLightCard = index % 2 === 1

          const cardBackground = isLightCard ? '#D5F1F0' : '#07262B'
          const cardText = isLightCard ? '#07262B' : '#FFFFFF'
          const mutedText = isLightCard
            ? 'rgba(7,38,43,0.72)'
            : 'rgba(255,255,255,0.72)'
          const subtleText = isLightCard
            ? 'rgba(7,38,43,0.5)'
            : 'rgba(255,255,255,0.45)'

          return (
            <div
              key={project.slug}
              className="sticky flex min-h-[82vh] items-center py-4"
              style={{
                top: `${64 + index * 14}px`,
                zIndex: index + 1,
              }}
            >
              <article
                data-card
                className="grid w-full origin-top grid-cols-1 gap-9 overflow-hidden rounded-3xl border p-6 shadow-xl md:grid-cols-2 md:items-center md:gap-12 md:p-10 lg:p-12"
                style={{
                  backgroundColor: cardBackground,
                  color: cardText,
                  borderColor: isLightCard
                    ? 'rgba(10,124,121,0.25)'
                    : 'rgba(54,203,200,0.24)',
                  boxShadow: '0 28px 80px -35px rgba(7,38,43,0.35)',
                  willChange: 'transform',
                }}
              >
                {/* Project information */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase">
                    <span style={{ color: '#0A7C79' }}>
                      {project.index}
                    </span>

                    <span
                      className="h-px w-8"
                      style={{
                        backgroundColor: 'rgba(10,124,121,0.55)',
                      }}
                    />

                    <span
                      style={{
                        color: isLightCard
                          ? 'rgba(7,38,43,0.65)'
                          : 'rgba(255,255,255,0.62)',
                      }}
                    >
                      {project.category}{project.year && <> · {project.year}</>}
                    </span>
                  </div>

                  <h3
                    className="mt-6 font-sans text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl"
                    style={{ color: cardText }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-5 max-w-md text-sm leading-7 md:text-base"
                    style={{ color: mutedText }}
                  >
                    {project.summary}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {!project.externalOnly && <Link
                      href={`/work/${project.slug}`}
                      data-cursor="View"
                      className="group inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                      style={{
                        backgroundColor: isLightCard
                          ? '#0A7C79'
                          : '#36CBC8',
                        color: isLightCard ? '#FFFFFF' : '#07262B',
                      }}
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>}

                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Live"
                        className="group inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-1"
                        style={{
                          borderColor: isLightCard
                            ? 'rgba(7,38,43,0.3)'
                            : 'rgba(255,255,255,0.25)',
                          color: cardText,
                        }}
                      >
                        Live Website
                        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>

                  <div
                    className="mt-10 h-px w-full"
                    style={{
                      backgroundColor: isLightCard
                        ? 'rgba(7,38,43,0.15)'
                        : 'rgba(255,255,255,0.12)',
                    }}
                  />

                  <p
                    className="mt-4 text-xs tracking-[0.12em] uppercase"
                    style={{ color: subtleText }}
                  >
                    NexaTech Networks · Project {index + 1}
                  </p>
                </div>

                {/* Project preview */}
                <div
                  className="overflow-hidden rounded-2xl border"
                  style={{ borderColor: 'rgba(10,124,121,0.22)', backgroundColor: '#F1FAFA' }}
                >
                  {project.image ? (
                    <Laptop src={project.image} alt={`${project.title} project preview`} priority={index === 0} />
                  ) : (
                    <div className="project-cover-art flex aspect-[16/10] flex-col justify-end p-6 sm:p-8">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">NexaTech Networks</span>
                      <span className="mt-2 text-2xl font-semibold uppercase tracking-tight text-white sm:text-3xl">{project.title}</span>
                    </div>
                  )}
                </div>
              </article>
            </div>
          )
        })}
      </div>

      {/* All projects link */}
      <div className="relative mx-auto mt-16 flex max-w-7xl justify-center px-5 md:mt-20 md:px-8">
        <Link
          href="/projects"
          data-cursor="View All"
          className="group inline-flex items-center gap-3 rounded-full border px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          style={{
            borderColor: 'rgba(10,124,121,0.3)',
            color: 'var(--color-ink)',
            backgroundColor: 'rgba(255,255,255,0.55)',
          }}
        >
          Explore All Projects
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  )
}
