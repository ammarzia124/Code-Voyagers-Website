'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Section, Container, Button } from '@/components/ui'

export function FinalCta() {
  return (
    <Section tone="dark" className="py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            className="mb-6 text-h2 text-paper"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Got a tech problem? Let&apos;s solve it together.
          </motion.h2>

          <motion.p
            className="mb-8 text-lg text-paper/80"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Book a free 30-minute consultation. We&apos;ll understand your goals
            and give you honest next steps, with no commitment.
          </motion.p>

          <motion.div
            className="mb-12 flex flex-col justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="primary" href="/contact?type=consultation">
              Get free IT advice
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="secondary" href="/work">
              See our work
            </Button>
          </motion.div>

          <motion.p
            className="text-sm text-paper/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Peshawar, Pakistan · Serving clients worldwide
          </motion.p>
        </div>
      </Container>
    </Section>
  )
}
