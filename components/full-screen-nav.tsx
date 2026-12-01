
'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  X,
  ChevronDown,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'

interface FullScreenNavProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const WHO_WE_ARE = [
  { label: 'What Makes Us Different', href: '/difference' },
  { label: 'Our Mission', href: '/mission' },
  { label: 'About Us', href: '/team' },
]

const MAIN_LINKS = [
  { label: 'Home', href: '/#hero', number: '01' },
  { label: 'About', href: '/#about', number: '02' },
  { label: 'Services', href: '/services', number: '03' },
  { label: 'Projects', href: '/projects', number: '04' },
]

const POLICIES = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
]

const FullScreenNav = ({
  open,
  setOpen,
}: FullScreenNavProps) => {
  const router = useRouter()
  const pathname = usePathname()

  const fullScreenRef = useRef<HTMLDivElement>(null)

  const [currentTime, setCurrentTime] = useState('')
  const [dropOpen, setDropOpen] = useState(false)

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Karachi',
        })
      )
    }

    updateTime()

    const interval = window.setInterval(updateTime, 1000)

    return () => window.clearInterval(interval)
  }, [])

  // Close menu with Escape key
  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setDropOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open, setOpen])

  // Navigation handler
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault()

    setOpen(false)
    setDropOpen(false)

    const isHash = path.includes('#')

    if (isHash) {
      const [targetPath, id] = path.split('#')
      const destination = targetPath || pathname

      if (pathname === destination) {
        window.setTimeout(() => {
          const element = id
            ? document.getElementById(id)
            : null

          const lenis = (window as any).__lenis

          if (element && lenis?.scrollTo) {
            lenis.scrollTo(element, { duration: 1.2 })
          } else if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            })
          } else {
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        }, 550)

        return
      }
    }

    window.setTimeout(() => {
      router.push(path)
    }, 450)
  }

  // GSAP staircase animation
  useGSAP(
    () => {
      const root = fullScreenRef.current

      if (!root) return

      const stairs = root.querySelectorAll('.stairing')
      const mainContent = root.querySelectorAll('.menu-content')
      const footerContent = root.querySelectorAll('.menu-footer')

      const timeline = gsap.timeline()

      if (open) {
        gsap.set(root, { display: 'block' })

        gsap.set(stairs, {
          height: '0%',
        })

        gsap.set(mainContent, {
          opacity: 0,
          y: 25,
        })

        gsap.set(footerContent, {
          opacity: 0,
          y: 15,
        })

        timeline.to(stairs, {
          height: '100%',
          duration: 0.7,
          stagger: {
            amount: -0.3,
          },
          ease: 'power3.inOut',
        })

        timeline.to(
          mainContent,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.2'
        )

        timeline.to(
          footerContent,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.35'
        )
      } else {
        timeline.to(mainContent, {
          opacity: 0,
          y: 15,
          duration: 0.3,
          stagger: 0.025,
          ease: 'power2.in',
        })

        timeline.to(
          footerContent,
          {
            opacity: 0,
            y: 10,
            duration: 0.2,
          },
          '<'
        )

        timeline.to(stairs, {
          height: '0%',
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.inOut',
        })

        timeline.set(root, {
          display: 'none',
        })
      }

      return () => {
        timeline.kill()
      }
    },
    {
      dependencies: [open],
      scope: fullScreenRef,
      revertOnUpdate: true,
    }
  )

  return (
    <div
      ref={fullScreenRef}
      className="
        fullscreennav
        fixed inset-0 z-[110]
        hidden h-[100dvh] w-full
        overflow-hidden
        bg-[#F7FBFB]
        text-[#172B2D]
      "
      role="dialog"
      aria-modal="true"
      aria-label="Main navigation menu"
      aria-hidden={!open}
    >

      {/* ==================================
          BACKGROUND STAIRS
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex h-full w-full"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="
              stairing
              h-0 w-1/5
              border-r border-[#27C6C2]/10
              bg-[#EAF7F6]
            "
          />
        ))}
      </div>

      {/* ==================================
          BACKGROUND DECORATION
      ================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-20 z-0
          h-[400px] w-[400px]
          rounded-full bg-[#27C6C2]/10
          blur-[100px]
        "
      />

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <div className="relative z-10 flex h-full flex-col">

        {/* Header */}
        <header className="menu-footer flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12">

          {/* Brand */}
          <Link
            href="/"
            onClick={(event) => handleNavClick(event, '/')}
            className="flex items-center gap-3"
            aria-label="NexaTech Networks Home"
          >
            <img
              src="/Logo.png"
              alt="NexaTech Networks"
              className="h-11 w-11 rounded-full object-contain"
            />

            <span className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight text-[#172B2D]">
                NexaTech
              </span>

              <span className="text-[9px] font-semibold tracking-[0.23em] text-[#087F7B]">
                NETWORKS
              </span>
            </span>
          </Link>

          {/* Close button */}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setDropOpen(false)
            }}
            aria-label="Close navigation menu"
            className="
              flex h-11 w-11 items-center justify-center
              rounded-full border border-[#DDECEB]
              bg-white text-[#087F7B]
              shadow-sm
              transition-all duration-300
              hover:rotate-90 hover:border-[#27C6C2]
              hover:bg-[#27C6C2] hover:text-[#101B1D]
            "
          >
            <X size={22} strokeWidth={1.8} />
          </button>
        </header>

        {/* ==================================
            NAVIGATION LINKS
        ================================== */}

        <main
          className="
            flex min-h-0 flex-1
            flex-col justify-center
            overflow-y-auto
            px-5 py-8 sm:px-10
            lg:px-16
          "
        >

          <div className="mx-auto w-full max-w-5xl">

            {/* Section label */}
            <div className="menu-content mb-7 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#27C6C2]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#087F7B]">
                Explore NexaTech
              </span>
            </div>

            {/* Main navigation */}
            <div className="border-t border-[#172B2D]/10">

              {MAIN_LINKS.map((item) => (
                <div
                  key={item.label}
                  className="menu-content border-b border-[#172B2D]/10"
                >
                  <Link
                    href={item.href}
                    onClick={(event) =>
                      handleNavClick(event, item.href)
                    }
                    className="
                      group flex items-center justify-between
                      gap-4 py-4 sm:py-5
                    "
                  >
                    <span className="flex items-center gap-4 sm:gap-7">

                      <span className="
                        font-mono text-[10px]
                        tracking-widest text-[#087F7B]/60
                        sm:text-xs
                      ">
                        {item.number}
                      </span>

                      <span className="
                        text-3xl font-medium uppercase
                        leading-none tracking-[-0.055em]
                        text-[#172B2D]
                        transition-colors duration-300
                        group-hover:text-[#087F7B]
                        sm:text-5xl
                        lg:text-6xl
                      ">
                        {item.label}
                      </span>

                    </span>

                    <ArrowUpRight
                      size={25}
                      strokeWidth={1.5}
                      className="
                        shrink-0 text-[#27C6C2]
                        opacity-40
                        transition-all duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                        group-hover:opacity-100
                      "
                    />
                  </Link>
                </div>
              ))}

            </div>

            {/* ==================================
                WHO WE ARE DROPDOWN
            ================================== */}

            <div className="menu-content border-b border-[#172B2D]/10">

              <button
                type="button"
                onClick={() => setDropOpen((previous) => !previous)}
                aria-expanded={dropOpen}
                aria-controls="who-we-are-menu"
                className="
                  flex w-full items-center
                  justify-between gap-4 py-5
                  text-left
                "
              >
                <span className="
                  text-3xl font-medium uppercase
                  leading-none tracking-[-0.055em]
                  text-[#172B2D]
                  transition-colors duration-300
                  hover:text-[#087F7B]
                  sm:text-5xl lg:text-6xl
                ">
                  Who We Are
                </span>

                <ChevronDown
                  size={25}
                  className={`
                    shrink-0 text-[#087F7B]
                    transition-transform duration-300
                    ${dropOpen ? 'rotate-180' : ''}
                  `}
                />
              </button>

              <div
                id="who-we-are-menu"
                className={`
                  grid transition-all duration-300
                  ${dropOpen
                    ? 'grid-rows-[1fr] pb-5 opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                  }
                `}
              >
                <div className="min-h-0 overflow-hidden">

                  <div className="grid gap-2 sm:grid-cols-3">

                    {WHO_WE_ARE.map((item, index) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(event) =>
                          handleNavClick(event, item.href)
                        }
                        className="
                          group flex items-center
                          justify-between gap-2
                          rounded-xl border border-[#DDECEB]
                          bg-white px-4 py-4
                          text-sm font-medium text-[#34494B]
                          transition-all duration-300
                          hover:border-[#27C6C2]
                          hover:bg-[#EAF7F6]
                          hover:text-[#087F7B]
                        "
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[10px] text-[#27C6C2]">
                            0{index + 1}
                          </span>

                          {item.label}
                        </span>

                        <ArrowUpRight
                          size={15}
                          className="
                            shrink-0 opacity-40
                            transition-all
                            group-hover:-translate-y-0.5
                            group-hover:translate-x-0.5
                            group-hover:opacity-100
                          "
                        />
                      </Link>
                    ))}

                  </div>

                </div>
              </div>
            </div>

          </div>
        </main>

        {/* ==================================
            FOOTER
        ================================== */}

        <footer className="
          menu-footer
          border-t border-[#172B2D]/10
          bg-white/70
          px-5 py-5
          sm:px-8 lg:px-12
        ">

          <div className="
            mx-auto flex max-w-7xl
            flex-col gap-5
            sm:flex-row sm:items-center
            sm:justify-between
          ">

            {/* Location */}
            <div className="flex items-center gap-2 text-xs text-[#647477]">
              <MapPin size={15} className="text-[#087F7B]" />

              <span>Johar Town, Lahore, Pakistan</span>
            </div>

            {/* Policies */}
            <nav
              aria-label="Legal navigation"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {POLICIES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="
                    text-xs text-[#647477]
                    transition-colors
                    hover:text-[#087F7B]
                  "
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Time */}
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#087F7B]">
              <span className="
                h-1.5 w-1.5 rounded-full
                bg-[#27C6C2]
              " />

              PKT {currentTime}
            </div>

          </div>

          <div className="
            mx-auto mt-5 max-w-7xl
            border-t border-[#172B2D]/10
            pt-4 text-center
          ">
            <p className="text-[10px] tracking-wide text-[#647477]">
              © {new Date().getFullYear()} NexaTech Networks. All rights reserved.
            </p>
          </div>

        </footer>

      </div>
    </div>
  )
}

export default FullScreenNav
