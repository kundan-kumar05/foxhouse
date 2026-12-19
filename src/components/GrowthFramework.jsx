import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { GROWTH_FRAMEWORK } from '../data/siteData';
import { Reveal, SectionHeader, ActionButton, EASE_LUXURY } from './MotionPrimitives';

export default function GrowthFramework() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = GROWTH_FRAMEWORK[activeIndex];

  return (
    <section className="py-20 lg:py-28 bg-charcoal text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 w-[34rem] h-[34rem] rounded-full bg-fox-copper/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <Reveal>
            <SectionHeader
              eyebrow="The Growth Framework"
              title="From Business Capabilities to"
              highlight="Market Opportunities."
              subtitle="A structured four-stage progression designed to take industrial and B2B businesses from strategic clarity to sustained commercial demand."
              theme="dark"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ActionButton to="/approach" variant="outlineLight" size="sm">
              Explore Our Full Process
            </ActionButton>
          </Reveal>
        </div>

        {/* Desktop Interactive Horizontal Timeline */}
        <div className="hidden lg:block">
          {/* Timeline Track */}
          <div className="relative mb-10">
            <div className="h-[2px] w-full bg-white/15 rounded-full" />
            <motion.div
              className="absolute top-0 left-0 h-[2px] bg-fox-copper rounded-full"
              initial={false}
              animate={{
                width: `${((activeIndex + 1) / GROWTH_FRAMEWORK.length) * 100}%`,
              }}
              transition={{ duration: 0.4, ease: EASE_LUXURY }}
            />

            <div className="grid grid-cols-4 gap-6 -mt-5">
              {GROWTH_FRAMEWORK.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx <= activeIndex;

                return (
                  <button
                    key={item.stage}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group text-left focus:outline-none pt-1"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-display text-xs font-bold border transition-all duration-300 ${
                          isActive
                            ? 'bg-fox-copper border-fox-copper text-white scale-110 shadow-copper'
                            : isPast
                            ? 'bg-charcoal border-fox-copper text-copper-glow'
                            : 'bg-charcoal border-white/25 text-neutral-400 group-hover:border-white/60'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span
                        className={`text-xs uppercase tracking-widest font-semibold transition-colors ${
                          isActive ? 'text-copper-glow' : 'text-neutral-500'
                        }`}
                      >
                        Stage {item.stage}
                      </span>
                    </div>

                    <div
                      className={`p-5 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-charcoal-light border-fox-copper/70 shadow-lg'
                          : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <h3
                        className={`font-display text-lg font-bold transition-colors ${
                          isActive ? 'text-white' : 'text-neutral-200'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-neutral-400">{item.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.stage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              className="rounded-3xl border border-white/15 bg-charcoal-light/90 p-8 xl:p-10 grid grid-cols-12 gap-8 items-center"
            >
              <div className="col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow">
                  <span>Stage {activeStage.stage}</span>
                  <span>&bull;</span>
                  <span>{activeStage.subtitle}</span>
                </div>
                <h4 className="font-display text-2xl xl:text-3xl font-bold text-white">
                  {activeStage.title}
                </h4>
                <p className="text-neutral-300 text-base leading-relaxed max-w-xl">
                  {activeStage.summary}
                </p>
              </div>

              <div className="col-span-5 bg-charcoal/80 border border-white/10 rounded-2xl p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3.5">
                  Key Focus Areas
                </div>
                <ul className="space-y-2.5">
                  {activeStage.focusPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-6 border-l border-white/20 space-y-8">
          {GROWTH_FRAMEWORK.map((item, idx) => (
            <Reveal key={item.stage} delay={idx * 0.06}>
              <div className="relative">
                <span className="absolute -left-[37px] top-1 w-6 h-6 rounded-full bg-fox-copper text-white font-display text-[11px] font-bold flex items-center justify-center ring-4 ring-charcoal">
                  {item.stage}
                </span>

                <div className="rounded-2xl border border-white/12 bg-charcoal-light p-6 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-copper-glow">
                    Stage {item.stage} &bull; {item.subtitle}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">{item.summary}</p>
                  <ul className="pt-2 space-y-2 border-t border-white/10">
                    {item.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200">
                        <ArrowRight className="w-3.5 h-3.5 text-fox-copper shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
