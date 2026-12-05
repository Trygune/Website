import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import * as motion from 'motion/react-client'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden"
    >
      <div className="px-6 py-20 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Content */}
          <div className="relative z-10">
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-3xl text-[clamp(3.2rem,7vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.065em] pt-8"
            >
              I build
              <span className="block text-primary">digital</span>
              experiences
              <span className="block text-muted-foreground">that matter.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
            >
              I&apos;m Farbod, a Front-End Developer passionate about building
              clean, accessible, and meaningful digital experiences using React,
              Next.js, and TypeScript.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/projects"
                className="group inline-flex h-12 items-center gap-3 rounded-xl bg-foreground px-6 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Explore projects
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex h-12 items-center gap-3 rounded-xl border bg-background/60 px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-muted"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[490px]"
          >
            {/* Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-10 rounded-full bg-primary/15 blur-[90px]"
            />

            {/* Main Card */}
            <div className="relative overflow-hidden rounded-[2rem] border bg-card/80 p-5 shadow-2xl shadow-black/[0.06] backdrop-blur-xl sm:p-7">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b pb-5">
                <div className="flex items-center gap-2">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Code2 className="size-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">Creative process</p>
                    <p className="text-xs text-muted-foreground">
                      Design & development
                    </p>
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-red-400/80" />
                  <span className="size-2 rounded-full bg-yellow-400/80" />
                  <span className="size-2 rounded-full bg-green-400/80" />
                </div>
              </div>

              {/* Visual Center */}
              <div className="relative my-6 flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-muted/60">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      'radial-gradient(currentColor 0.7px, transparent 0.7px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                {/* Orbit */}
                <div
                  aria-hidden="true"
                  className="absolute size-[230px] rounded-full border border-primary/15"
                />

                <div
                  aria-hidden="true"
                  className="absolute size-[175px] rounded-full border border-dashed border-primary/20"
                />

                {/* Core */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="relative flex size-36 items-center justify-center rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/20 via-primary/5 to-background shadow-xl shadow-primary/10"
                >
                  <div className="absolute inset-3 rounded-[2rem] border border-primary/15" />

                  <div className="flex size-20 items-center justify-center rounded-3xl bg-background shadow-lg">
                    <Code2 className="size-10 text-primary" />
                  </div>
                </motion.div>

                {/* Floating labels */}
                <div className="absolute left-5 top-8 rounded-xl border bg-card/90 px-3 py-2 shadow-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-3.5 text-primary" />
                    <span className="text-xs font-medium">Creative UI</span>
                  </div>
                </div>

                <div className="absolute bottom-8 right-5 rounded-xl border bg-card/90 px-3 py-2 shadow-lg backdrop-blur">
                  <div className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-medium">Clean code</span>
                  </div>
                </div>
              </div>

              {/* Stack */}
              <div>
                <div className="mb-4 flex items-center justify-start">
                  <span className="text-xs font-medium text-muted-foreground">
                    CURRENT TECH STACK
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Floating Accent */}
            <div className="absolute -right-4 -top-5 -z-10 size-24 rounded-[2rem] border border-primary/20 bg-primary/[0.04] rotate-12" />

            <div className="absolute -bottom-5 -left-5 -z-10 size-20 rounded-full border border-primary/20 bg-primary/[0.04]" />
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 flex items-center justify-between border-t pt-6"
        >
          <span className="text-xs tracking-wide text-muted-foreground">
            FRONT-END DEVELOPER · DIGITAL CRAFTSMANSHIP
          </span>

          <Link
            href="#about"
            className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Scroll to explore
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
