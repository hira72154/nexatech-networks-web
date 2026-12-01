
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, MoveDown } from 'lucide-react'
import { useContact } from '@/components/contact-modal'

gsap.registerPlugin(ScrollTrigger)

export function Hero({ startDelay = 0 }: { startDelay?: number }) {
  const root = useRef<HTMLDivElement>(null)
  const { open } = useContact()

  useEffect(() => {
    const el = root.current
    if (!el) return

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const items = el.querySelectorAll('[data-reveal]')
    const background = el.querySelector('.hero-background')
    const inner = el.querySelector('.hero-inner')

    if (reduced) {
      gsap.set(items, { opacity: 1, y: 0 })
      gsap.set(background, { opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.13,
          delay: startDelay,
          ease: 'power3.out',
        }
      )

      gsap.fromTo(
        background,
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.8,
          delay: startDelay,
          ease: 'power2.out',
        }
      )

      if (inner) {
        gsap.to(inner, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, el)

    const handleMouseMove = (e: MouseEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return

      const x = (e.clientX / window.innerWidth - 0.5) * 15
      const y = (e.clientY / window.innerHeight - 0.5) * 15

      gsap.to(inner, {
        x,
        y,
        duration: 1.5,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      ctx.revert()
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [startDelay])

  useEffect(() => {
    const video = root.current?.querySelector(
      '.hero-video'
    ) as HTMLVideoElement | null

    if (!video) return

    video.muted = true
    video.loop = true
    video.playsInline = true

    const startVideo = () => {
      if (document.hidden) return

      video.play().catch(() => {
        // Autoplay may be blocked by browser settings.
      })
    }

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause()
      } else {
        startVideo()
      }
    }

    video.addEventListener('canplay', startVideo)
    document.addEventListener('visibilitychange', handleVisibility)

    if (video.readyState >= 2) startVideo()

    return () => {
      video.removeEventListener('canplay', startVideo)
      document.removeEventListener('visibilitychange', handleVisibility)
      video.pause()
    }
  }, [])

  return (
    <section
      ref={root}
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center bg-[#F1FAFA] px-2 py-3 sm:px-3 lg:px-4"
    >
      <div className="relative h-[calc(100svh-1.5rem)] min-h-[620px] max-h-[900px] w-full overflow-hidden rounded-2xl bg-[#07262B] md:rounded-[2rem]">

        {/* Background video */}
        <div className="hero-background absolute inset-0 overflow-hidden">
          <div className="hero-inner absolute inset-[-4%] h-[108%] w-[108%]">
            <video
              className="hero-video h-full w-full object-cover object-[65%_center] md:object-center"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/herovideo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#041B20]/95 via-[#07262B]/75 to-[#07262B]/20" />

        {/* Bottom overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#041B20]/80 via-transparent to-[#041B20]/20" />

        {/* Teal atmospheric light */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#36CBC8]/15 blur-[120px]" />

        {/* Grid */}
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />

        {/* Main content */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 py-16 sm:px-10 md:px-14 lg:px-20">

          <div className="w-full max-w-3xl">

            {/* Brand label */}
            <div
              data-reveal
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#36CBC8]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#65DCD7]">
                NexaTech Networks
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-balance font-sans text-[12vw] font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">

              <span data-reveal className="block">
                Technology
              </span>

              <span data-reveal className="block">
                That Moves
              </span>

              <span
                data-reveal
                className="block text-[#36CBC8]"
              >
                Business Forward.
              </span>

            </h1>

            {/* Description */}
            <p
              data-reveal
              className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base md:text-lg"
            >
              We transform ideas into powerful digital experiences
              through intelligent technology, creative design,
              and scalable software solutions.
            </p>

            {/* Services tags */}
            <div
              data-reveal
              className="mt-6 flex flex-wrap gap-2"
            >
              {['Web Development', 'Artificial Intelligence', 'Cloud Solutions'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            {/* CTA buttons */}
            <div
              data-reveal
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={open}
                className="group flex items-center gap-3 rounded-full bg-[#36CBC8] px-7 py-4 text-sm font-semibold text-[#07262B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#65DCD7] hover:shadow-[0_10px_35px_rgba(54,203,200,0.25)]"
              >
                Let's Build Together

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <a
                href="#work"
                className="group flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#36CBC8] hover:bg-white/10"
              >
                Explore Our Work

                <ArrowUpRight
                  size={17}
                  className="text-[#36CBC8] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

          </div>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-7 left-7 right-7 z-10 flex items-center justify-between border-t border-white/15 pt-5 sm:left-10 sm:right-10">

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
            Innovation • Technology • Growth
          </span>

          <a
            href="#work"
            aria-label="Scroll to projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#36CBC8] transition-all hover:border-[#36CBC8] hover:bg-[#36CBC8]/10"
          >
            <MoveDown size={17} />
          </a>

        </div>
      </div>
    </section>
  )
}
