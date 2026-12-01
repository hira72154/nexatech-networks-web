
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createPortal } from 'react-dom'
import {
  ChevronDown,
  MessageSquare,
  Menu,
  ArrowUpRight,
} from 'lucide-react'

import FullScreenNav from './full-screen-nav'
import { useContact } from '@/components/contact-modal'

const WHO_WE_ARE = [
  { label: 'What Makes Us Different', href: '/difference' },
  { label: 'Our Mission', href: '/mission' },
  { label: 'About Us', href: '/team' },
]

const LINKS = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
]

export function Navbar({ delay = 0 }: { delay?: number }) {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  const { open: openContact } = useContact()

  // Mount portal after client rendering
  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock scrolling when mobile navigation is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    if (open) {
      ;(window as any).__lenis?.stop?.()
    } else {
      ;(window as any).__lenis?.start?.()
    }

    return () => {
      document.body.style.overflow = ''
      ;(window as any).__lenis?.start?.()
    }
  }, [open])

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      {mounted &&
        createPortal(
          <>
            <header
              className="pointer-events-none fixed inset-x-0 top-0 z-[100]"
              style={{ animationDelay: `${delay}s` }}
            >
              <div className="mx-auto flex w-full items-center justify-center px-4 pt-4 sm:px-8 sm:pt-5">

                <nav
                  aria-label="Main navigation"
                  className={`
                    pointer-events-auto relative flex h-[66px]
                    w-full max-w-[1120px] items-center justify-between
                    rounded-full px-3 sm:px-5
                    border border-[#DDECEB]
                    bg-white/95 backdrop-blur-2xl
                    transition-all duration-300
                    ${scrolled
                      ? 'shadow-[0_12px_35px_rgba(16,43,45,0.12)]'
                      : 'shadow-[0_5px_22px_rgba(16,43,45,0.06)]'
                    }
                  `}
                >

                  {/* Logo */}
                  <Link
                    href="/"
                    aria-label="NexaTech Networks Home"
                    className="relative z-10 flex shrink-0 items-center gap-2.5"
                    onClick={() => setDropOpen(false)}
                  >
                    <Image
                      src="/Logo.png"
                      alt="NexaTech Networks"
                      width={46}
                      height={46}
                      priority
                      className="h-11 w-11 rounded-full object-contain"
                    />

                    <span className="flex flex-col leading-tight">
                      <span className="text-[15px] font-bold tracking-tight text-[#172B2D] sm:text-base">
                        NexaTech
                      </span>
                      <span className="text-[9px] font-semibold tracking-[0.23em] text-[#087F7B]">
                        NETWORKS
                      </span>
                    </span>
                  </Link>

                  {/* Desktop Navigation */}
                  <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex">

                    <NavItem href="/#hero">
                      Home
                    </NavItem>

                    {/* Who We Are Dropdown */}
                    <div
                      className="relative"
                      onMouseEnter={() => setDropOpen(true)}
                      onMouseLeave={() => setDropOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setDropOpen((value) => !value)}
                        aria-expanded={dropOpen}
                        aria-haspopup="true"
                        className={`
                          flex items-center gap-1.5 rounded-full px-3.5 py-2.5
                          text-[13px] font-semibold transition-colors
                          ${dropOpen
                            ? 'bg-[#EAF7F6] text-[#087F7B]'
                            : 'text-[#34494B] hover:bg-[#EAF7F6] hover:text-[#087F7B]'
                          }
                        `}
                      >
                        Who We Are

                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-300 ${
                            dropOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* Dropdown Panel */}
                      <div
                        className={`
                          absolute left-0 top-full z-50 w-[285px] pt-4
                          transition-all duration-200
                          ${dropOpen
                            ? 'visible translate-y-0 opacity-100'
                            : 'invisible -translate-y-2 opacity-0'
                          }
                        `}
                      >
                        <div className="rounded-2xl border border-[#E2ECEB] bg-white p-2 shadow-[0_18px_50px_rgba(16,43,45,0.12)]">

                          {WHO_WE_ARE.map((item, index) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setDropOpen(false)}
                              className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-[#34494B] transition-colors hover:bg-[#EAF7F6] hover:text-[#087F7B]"
                            >
                              <span className="flex items-center gap-3">
                                <span className="font-mono text-[10px] text-[#27C6C2]">
                                  0{index + 1}
                                </span>

                                {item.label}
                              </span>

                              <ArrowUpRight
                                size={15}
                                className="text-[#087F7B] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                              />
                            </Link>
                          ))}

                        </div>
                      </div>
                    </div>

                    {LINKS.slice(1).map((link) => (
                      <NavItem
                        key={link.label}
                        href={link.href}
                      >
                        {link.label}
                      </NavItem>
                    ))}

                  </div>

                  {/* Right Actions */}
                  <div className="relative z-10 flex shrink-0 items-center gap-2">

                    {/* Contact */}
                    <button
                      type="button"
                      onClick={openContact}
                      aria-label="Open contact form"
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-full border border-[#DDECEB]
                        bg-white text-[#087F7B]
                        transition-all duration-300
                        hover:border-[#27C6C2]
                        hover:bg-[#EAF7F6]
                        sm:h-11 sm:w-11
                      "
                    >
                      <MessageSquare size={18} />
                    </button>

                    {/* Mobile Menu */}
                    <button
                      type="button"
                      onClick={() => setOpen(true)}
                      aria-label="Open navigation menu"
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-full bg-[#27C6C2]
                        text-[#101B1D]
                        transition-all duration-300
                        hover:bg-[#20B3AF]
                        sm:h-11 sm:w-11
                        lg:hidden
                      "
                    >
                      <Menu size={20} />
                    </button>

                    {/* Desktop CTA */}
                    <button
                      type="button"
                      onClick={openContact}
                      className="
                        hidden items-center gap-2 rounded-full
                        bg-[#101B1D] px-5 py-3
                        text-xs font-bold text-white
                        transition-all duration-300
                        hover:bg-[#087F7B]
                        lg:flex
                      "
                    >
                      Let's Talk
                      <ArrowUpRight size={15} />
                    </button>

                    {/* Tablet Menu */}
                    <button
                      type="button"
                      onClick={() => setOpen(true)}
                      aria-label="Open navigation menu"
                      className="
                        hidden h-11 w-11 items-center justify-center
                        rounded-full bg-[#27C6C2] text-[#101B1D]
                        transition-all hover:bg-[#20B3AF]
                        md:flex lg:hidden
                      "
                    >
                      <Menu size={20} />
                    </button>

                  </div>
                </nav>
              </div>
            </header>

            {/* Existing Full Screen Navigation */}
            <FullScreenNav
              open={open}
              setOpen={setOpen}
            />
          </>,
          document.body
        )}
    </>
  )
}

/* ==========================================
   NAVIGATION LINK
   ========================================== */

function NavItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="
        rounded-full px-3.5 py-2.5
        text-[13px] font-semibold text-[#34494B]
        transition-all duration-300
        hover:bg-[#EAF7F6]
        hover:text-[#087F7B]
      "
    >
      {children}
    </Link>
  )
}
