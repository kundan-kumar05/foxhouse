import React from 'react';
import { Reveal, ActionButton } from './MotionPrimitives';

export default function CtaBanner({
  headline = 'Your Next Stage of Growth Starts With a Conversation.',
  description = "Let's understand your business, your market and your growth ambitions. Together, we'll build a marketing approach that moves your business forward.",
  buttonText = 'Book a Discovery Call',
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white py-20 lg:py-24">
      {/* Subtle geometric copper accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-fox-copper/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-60"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-charcoal-light/85 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[2px] w-7 bg-fox-copper rounded-full" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-glow">
                  Start the Dialogue
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
                {headline}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="shrink-0">
              <ActionButton to={to} variant="primary" size="lg">
                {buttonText}
              </ActionButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
