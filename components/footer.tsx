
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useContact } from '@/components/contact-modal'
import { projects } from '@/lib/projects'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'

const services = [
  'Design',
  'Development',
  'AI & Data',
  'Cloud & DevOps',
  'Digital Marketing',
]

const socials = [
  'LinkedIn',
  'Instagram',
  'GitHub',
  'Twitter',
]

export function Footer() {
  const { open } = useContact()

  return (
    <footer className="relative overflow-hidden bg-[#101B1D] text-white">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#27C6C2]/[0.07] blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">

            <Link href="/" className="flex w-fit items-center gap-3">
              <Image
                src="/Logo.png"
                alt="NexaTech Networks Logo"
                width={48}
                height={48}
                className="h-11 w-11 rounded-full object-contain"
                priority={false}
              />

              <span className="text-lg font-bold tracking-tight text-white">
                NexaTech
                <span className="block text-xs font-medium tracking-[0.2em] text-[#27C6C2]">
                  NETWORKS
                </span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-white/60">
              Building intelligent digital experiences through
              technology, innovation and creative solutions.
            </p>

            <button
              onClick={open}
              className="group flex w-fit items-center gap-3 rounded-full bg-[#27C6C2] px-6 py-3.5 text-sm font-bold text-[#101B1D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#52D9D5]"
              data-cursor
            >
              Start Your Project

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>

          {/* Work */}
          <FooterCol title="Our Work">
            {projects.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="footer-link"
                data-cursor
              >
                {project.title}
              </Link>
            ))}

            <Link href="/work" className="footer-link flex items-center gap-2">
              View All Projects
              <ArrowUpRight size={14} />
            </Link>
          </FooterCol>

          {/* Services */}
          <FooterCol title="Our Services">
            {services.map((service) => (
              <Link
                key={service}
                href="/services"
                className="footer-link"
                data-cursor
              >
                {service}
              </Link>
            ))}
          </FooterCol>

          {/* Contact */}
          <FooterCol title="Get In Touch">

            <a
              href="mailto:info@NexaTechnetworks.com"
              className="footer-link flex items-start gap-3"
            >
              <Mail size={17} className="mt-1 shrink-0 text-[#27C6C2]" />
              <span className="break-all">
                info@NexaTechnetworks.com
              </span>
            </a>

            <a
              href="tel:+921234567890"
              className="footer-link flex items-start gap-3"
            >
              <Phone size={17} className="mt-1 shrink-0 text-[#27C6C2]" />
              <span>+92 (123) 456-7890</span>
            </a>

            <div className="flex items-start gap-3 text-sm leading-6 text-white/55">
              <MapPin size={17} className="mt-1 shrink-0 text-[#27C6C2]" />
              <span>
                Johar Town,
                <br />
                Lahore, Pakistan
              </span>
            </div>

          </FooterCol>

          {/* Social */}
          <FooterCol title="Follow Us">
            {socials.map((social) => (
              <span
                key={social}
                className="footer-link flex items-center gap-2"
              >
                {social}
              </span>
            ))}
          </FooterCol>

        </div>

        {/* Large CTA */}
        <div className="mt-24 border-t border-white/10 pt-14 md:mt-32 md:pt-20">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#27C6C2]">
            Let's Build Something Great
          </p>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <h2 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Ready to
              <span className="font-serif font-normal italic text-[#27C6C2]">
                {' '}Scale?
              </span>
            </h2>

            <button
              onClick={open}
              className="group flex w-fit items-center gap-3 border-b border-[#27C6C2] pb-3 text-sm font-semibold text-white transition-colors hover:text-[#27C6C2]"
              data-cursor
            >
              Let's Talk About Your Project

              <ArrowUpRight
                size={18}
                className="text-[#27C6C2] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} NexaTech Networks.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/privacy" className="footer-link">
              Privacy Policy
            </Link>

            <Link href="/terms" className="footer-link">
              Terms of Service
            </Link>

            <Link href="/cookies" className="footer-link">
              Cookie Policy
            </Link>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#27C6C2]"
          >
            Back to top
            <ArrowUpRight size={15} />
          </Link>

        </div>

      </div>

      <style jsx>{`
        .footer-link {
          width: fit-content;
          color: rgba(255, 255, 255, 0.58);
          font-size: 0.875rem;
          line-height: 1.7;
          transition: color 0.25s ease;
        }

        .footer-link:hover {
          color: #27C6C2;
        }
      `}</style>

    </footer>
  )
}

function FooterCol({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
        {title}
      </h3>

      <nav className="flex flex-col items-start gap-3">
        {children}
      </nav>
    </div>
  )
}
