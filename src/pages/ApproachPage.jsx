import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import GrowthFramework from '../components/GrowthFramework';
import CtaBanner from '../components/CtaBanner';
import { APPROACH_STEPS } from '../data/siteData';
import { Reveal, SectionHeader, EASE_LUXURY } from '../components/MotionPrimitives';

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        title="A Disciplined Six-Stage Process From"
        highlight="Discovery to Demand."
        subtitle="We replace ad-hoc marketing activities with an ordered engagement sequence—ensuring strategic alignment, technical accuracy, and continuous commercial optimisation."
        breadcrumbs={[{ label: 'Our Approach' }]}
      />

      {/* Animated 6-Stage Process Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="How We Work With Clients"
              title="Six Structured Phases of"
              highlight="Execution & Alignment."
              align="center"
              className="mb-16"
            />
          </Reveal>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-warm-grey-dark"
            />

            <div className="space-y-10 md:space-y-12">
              {APPROACH_STEPS.map((item, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: EASE_LUXURY }}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                  >
                    {/* Center Node on Desktop */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-fox-copper text-white font-display text-sm font-bold items-center justify-center ring-8 ring-white shadow-copper">
                      {item.step}
                    </div>

                    {/* Card */}
                    <div
                      className={`${
                        isEven ? 'md:col-start-1 md:pr-6' : 'md:col-start-2 md:pl-6'
                      }`}
                    >
                      <div className="rounded-3xl border border-warm-grey-dark bg-warm-grey/45 hover:bg-white p-7 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="md:hidden w-8 h-8 rounded-full bg-fox-copper text-white font-display text-xs font-bold flex items-center justify-center">
                            {item.step}
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper">
                            Phase {item.step}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-bold text-charcoal">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-slate-muted leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="mt-5 pt-4 border-t border-warm-grey-dark space-y-2">
                          {item.outputs.map((out) => (
                            <div
                              key={out}
                              className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-charcoal"
                            >
                              <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0" />
                              <span>{out}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Growth Framework Connection */}
      <GrowthFramework />

      <CtaBanner />
    </>
  );
}
