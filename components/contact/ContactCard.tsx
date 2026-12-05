'use client'

import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import * as motion from 'motion/react-client'
import { useState } from 'react'

import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import ContactForm from './ContactForm'

const ContactCard = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)

  return (
    <Card
      className="
        relative isolate overflow-hidden
        border-border/70 bg-card/70
        shadow-xl shadow-black/[0.04]
        backdrop-blur-xl
      "
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-24 -top-24
          size-64 rounded-full bg-primary/[0.07]
          blur-[80px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-32 -left-24
          size-64 rounded-full bg-primary/[0.05]
          blur-[80px]
        "
      />

      <CardContent className="relative z-10 p-6 sm:p-8">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex min-h-[440px] flex-col
              items-center justify-center text-center
            "
          >
            {/* Success Icon */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/15 blur-2xl" />

              <div
                className="
                  relative flex size-20 items-center
                  justify-center rounded-3xl
                  border border-primary/20
                  bg-primary/[0.08] text-primary
                  shadow-lg shadow-primary/[0.08]
                "
              >
                <CheckCircle2 className="size-9" />
              </div>

              <div
                className="
                  absolute -right-2 -top-2 flex size-7
                  items-center justify-center rounded-full
                  border bg-background shadow-sm
                "
              >
                <Sparkles className="size-3.5 text-primary" />
              </div>
            </div>

            {/* Message */}
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">
              Message sent successfully
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
              Thanks for reaching out. I appreciate your message and will get
              back to you as soon as possible.
            </p>

            {/* Action */}
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsSubmitted(false)}
              className="
                group mt-8 h-11 gap-2 rounded-xl
                border-border/70 px-5
                transition-all duration-300
                hover:-translate-y-0.5 hover:border-primary/30
                hover:bg-primary/[0.04]
              "
            >
              Send another message
              <ArrowRight
                className="
                  size-4 transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ContactForm setIsSubmitted={setIsSubmitted} />
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

export default ContactCard
