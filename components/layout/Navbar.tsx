'use client'

import Link from 'next/link'
import { ArrowUpRight, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import * as motion from 'motion/react-client'
import MobileMenu from './MobileMenu'
import LinkedinIcon from '../icons/LinkedinIcon'
import GithubIcon from '../icons/GithubIcon'
import { navLinks } from './NavLinks'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32)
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <motion.nav
        layout
        transition={{
          layout: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        aria-label="Main navigation"
        className={`
    pointer-events-auto relative mx-auto grid
    grid-cols-[1fr_auto_1fr] items-center
    transition-[background-color,border-color,box-shadow,border-radius,padding]
    duration-500
    [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]
    ${
      isScrolled
        ? 'mt-3 h-14 w-[calc(100%-2rem)] max-w-6xl rounded-2xl border border-border/70 bg-background/80 px-4 shadow-lg shadow-black/[0.04] backdrop-blur-2xl sm:px-6'
        : 'mt-0 h-20 w-full rounded-none border border-transparent bg-transparent px-6 shadow-none lg:px-10'
    }
  `}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Farbod - Home"
          className="group flex w-fit items-center gap-2.5 justify-self-start"
        >
          <span
            className={`
              flex items-center justify-center rounded-xl
              bg-foreground font-semibold text-background
              transition-all duration-500
              ${isScrolled ? 'size-8 text-sm' : 'size-9 text-base'}
              group-hover:rotate-6
            `}
          >
            F
          </span>

          <span className="hidden text-lg font-semibold tracking-tight sm:inline">
            Farbod<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div
          className={`
            hidden items-center justify-center lg:flex
            rounded-full border p-1
            transition-all duration-500
            ${
              isScrolled
                ? 'border-transparent bg-transparent shadow-none'
                : 'border-border/50 bg-background/45 shadow-sm backdrop-blur-xl'
            }
          `}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="
                rounded-full px-4 py-2
                text-[13px] font-medium
                text-muted-foreground
                transition-all duration-200
                hover:bg-muted
                hover:text-foreground
              "
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 justify-self-end">
          {/* Social Links */}
          <div className="hidden items-center gap-1 xl:flex">
            <Link
              href="https://github.com/Trygune"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                rounded-lg p-2 text-muted-foreground
                transition-colors hover:bg-muted
                hover:text-foreground
              "
            >
              <GithubIcon className="size-4" />
            </Link>

            <Link
              href="https://www.linkedin.com/in/farbod-daneshmandfard"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="
                rounded-lg p-2 text-muted-foreground
                transition-colors hover:bg-muted
                hover:text-foreground
              "
            >
              <LinkedinIcon className="size-4" />
            </Link>
          </div>

          {/* Contact */}
          <Link
            href="/contact"
            className="
              group inline-flex h-9 items-center gap-2
              rounded-xl bg-foreground px-4
              text-xs font-medium text-background
              transition-all duration-300
              hover:-translate-y-0.5 hover:opacity-90
              hover:shadow-md
            "
          >
            Let&apos;s talk
            <ArrowUpRight
              className="
                size-3.5 transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </Link>

          {/* Mobile Menu */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(true)}
            className="
              flex size-9 items-center justify-center
              rounded-xl border border-border/60
              text-muted-foreground transition-colors
              hover:bg-muted hover:text-foreground
              lg:hidden
            "
          >
            <Menu className="size-4" />
          </button>
        </div>
      </motion.nav>

      <div className="pointer-events-auto">
        <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </div>
    </header>
  )
}

export default Navbar
