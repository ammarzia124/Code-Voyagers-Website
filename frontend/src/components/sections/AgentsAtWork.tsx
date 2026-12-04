'use client'

import { motion } from 'motion/react'
import { Section, Container, Eyebrow, Badge, StatusDot, Reveal } from '@/components/ui'

const workflows = [
  {
    agent: 'INVOICES',
    steps: [
      '→ New invoice found in inbox',
      '→ Vendor matched: [supplier record]',
      '→ Amount checked against purchase order',
      '→ Sent to accounts for approval      ✓',
    ],
  },
  {
    agent: 'LEADS',
    steps: [
      '→ New lead from website form',
      '→ Company researched and scored',
      '→ Personal reply drafted',
      '→ Waiting for your approval          ✓',
    ],
  },
  {
    agent: 'REPORTS',
    steps: [
      '→ Data pulled from CRM and sheets',
      '→ Numbers cross-checked',
      '→ Weekly summary written',
      '→ Posted to your team channel        ✓',
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const stepVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3 },
  },
}

export function AgentsAtWork() {
  return (
    <Section tone="light">
      <Container>
        <div className="mb-12 md:mb-16">
          <Eyebrow className="mb-4">AGENTS AT WORK</Eyebrow>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-h2">What an AI agent actually does.</h2>
              <Badge>Example workflows</Badge>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {workflows.map((workflow, index) => (
            <Reveal key={workflow.agent} delay={index * 60}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="overflow-hidden rounded-lg border border-line bg-paper"
                aria-label={`Example workflow: ${workflow.agent}`}
              >
              {/* Terminal top bar */}
              <div className="flex items-center justify-between border-b border-line bg-paper-soft px-4 py-3">
                <span className="text-mono-label text-ink">{workflow.agent}</span>
                <StatusDot label="Running" />
              </div>

              {/* Terminal content */}
              <motion.div
                variants={containerVariants}
                className="space-y-2 p-4 font-mono text-sm leading-relaxed"
              >
                {workflow.steps.map((step, index) => {
                  const isLastStep = index === workflow.steps.length - 1
                  const [stepText, checkmark] = step.split('✓')

                  return (
                    <motion.div
                      key={index}
                      variants={stepVariants}
                      className="motion-reduce:opacity-100 motion-reduce:translate-x-0"
                    >
                      <span className="text-ink">{stepText}</span>
                      {isLastStep && checkmark !== undefined && (
                        <span className="text-live">✓</span>
                      )}
                    </motion.div>
                  )
                })}
              </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Example workflows. Every agent we build runs inside your tools, with
          human approval wherever it matters.
        </p>
      </Container>
    </Section>
  )
}
