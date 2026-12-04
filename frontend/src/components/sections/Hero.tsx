'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { Eyebrow } from '@/components/ui/eyebrow'
import { HeroDiagram } from '@/components/graphics/HeroDiagram'
import { site } from '@/content/site'

export function Hero() {
  const factLine = `Since ${site.foundedYear} · Peshawar, Pakistan · Clients across Pakistan and worldwide`

  return (
    <section className="bg-paper py-20 md:py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-[55%_45%] md:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <Eyebrow>IT CONSULTING &amp; SERVICES · PESHAWAR, PAKISTAN</Eyebrow>

            <h1 className="text-display">
              One tech team. Everything your business needs.
            </h1>

            <p className="text-lg md:text-xl leading-relaxed text-ink/80 max-w-2xl">
              Code Voyagers helps startups, businesses and institutions plan, build and grow
              with technology. IT advice, websites, apps, design, marketing and AI, from one
              team you can trust.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" href="/contact?type=consultation" className="w-full sm:w-auto">
                Get free IT advice
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="secondary" href="/work" className="w-full sm:w-auto">
                See our work
              </Button>
            </div>

            <p className="text-sm text-muted pt-4">{factLine}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <HeroDiagram />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
