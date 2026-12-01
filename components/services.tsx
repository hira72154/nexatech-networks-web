
'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    n: '01',
    title: 'Design',
    desc: 'Brand, product and interface design with an editorial sensibility. We make complex products feel calm and considered.',
    tags: ['Brand', 'Product', 'UI/UX', 'Design Systems'],
  },
  {
    n: '02',
    title: 'Development',
    desc: 'Robust, scalable engineering across web and mobile. Fast, accessible and built to last.',
    tags: ['Web', 'Mobile', 'APIs', 'Performance'],
  },
  {
    n: '03',
    title: 'AI & Data',
    desc: 'Applied AI and data products that turn information into decisions people trust.',
    tags: ['LLMs', 'RAG', 'Analytics', 'Pipelines'],
  },
  {
    n: '04',
    title: 'Cloud & DevOps',
    desc: 'Reliable infrastructure, automation and observability so your product stays fast and available.',
    tags: ['AWS', 'CI/CD', 'Observability', 'Scale'],
  },
  {
    n: '05',
    title: 'Digital Marketing',
    desc: 'Growth engineering and content that compounds — measured, honest and on-brand.',
    tags: ['SEO', 'Content', 'Analytics', 'Growth'],
  },
]

export function Services() {
  const section = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = section.current
    if (!el) return

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduced) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]')

      panels.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: () =>
            `top+=${(i / panels.length) * el.offsetHeight - window.innerHeight / 2} center`,
          end: () =>
            `top+=${((i + 1) / panels.length) * el.offsetHeight - window.innerHeight / 2} center`,
          onToggle: (self) => {
            if (self.isActive) setActive(i)
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={section}
      className="relative overflow-hidden bg-[#F1FAFA]"
    >
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -right-48 top-20 h-[450px] w-[450px] rounded-full bg-[#36CBC8]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#D5F1F0]/70 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-24 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-32">

        {/* Sticky left column */}
        <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center">

          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#0A7C79]">
            <span className="h-px w-9 bg-[#36CBC8]" />
            What We Do
          </p>

          <h2 className="mt-6 font-sans text-4xl font-semibold leading-[1.12] tracking-tight text-[#07262B] md:text-5xl lg:text-6xl">
            Five disciplines,
            <br />
            <span className="font-serif font-normal italic text-[#0A7C79]">
              one standard.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-[#45666A]">
            We bring specialised craft to every layer of your product — and we
            hold all of it to the same bar: skill.
          </p>

          <div className="mt-8">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 rounded-full bg-[#07262B] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A7C79] hover:shadow-[0_10px_30px_rgba(10,124,121,0.18)]"
            >
              Explore All Services

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Active progress indicator */}
          <div className="mt-12 hidden gap-2 md:flex">
            {services.map((s, i) => (
              <span
                key={s.n}
                className="h-1 flex-1 rounded-full transition-all duration-500"
                style={{
                  backgroundColor:
                    i === active ? '#36CBC8' : 'rgba(7,38,43,0.12)',
                }}
              />
            ))}
          </div>

          <p className="mt-4 hidden text-[10px] font-medium uppercase tracking-[0.2em] text-[#789497] md:block">
            {String(active + 1).padStart(2, '0')} / 05 — Our Expertise
          </p>
        </div>

        {/* Right column services */}
        <div className="flex flex-col">
          {services.map((s, i) => (
            <div
              key={s.n}
              data-panel
              className="group border-t border-[#07262B]/15 py-9 transition-all duration-500 md:py-12"
              style={{
                opacity: active === i ? 1 : 0.55,
              }}
            >
              {/* Number and title */}
              <div className="flex items-center gap-5">

                <span
                  className="font-mono text-sm font-medium tabular-nums transition-colors duration-300"
                  style={{
                    color: active === i ? '#0A7C79' : '#789497',
                  }}
                >
                  {s.n}
                </span>

                <h3
                  className="text-3xl font-semibold tracking-tight text-[#07262B] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#0A7C79] md:text-4xl"
                >
                  {s.title}
                </h3>

                <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#0A7C79]/20 text-[#0A7C79] transition-all duration-300 group-hover:border-[#36CBC8] group-hover:bg-[#36CBC8] group-hover:text-[#07262B]">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 max-w-lg pl-10 text-sm leading-7 text-[#45666A] md:text-base">
                {s.desc}
              </p>

              {/* Service tags */}
              <div className="mt-6 flex flex-wrap gap-2 pl-10">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#0A7C79]/20 bg-white/60 px-4 py-2 text-[11px] font-medium text-[#45666A] transition-all duration-300 hover:border-[#36CBC8] hover:bg-[#D5F1F0] hover:text-[#07262B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="border-t border-[#07262B]/15" />
        </div>
      </div>
    </section>
  )
}
