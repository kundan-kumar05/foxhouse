import React from 'react';
import { Factory, CarFront, Sprout, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { INDUSTRIES } from '../data/siteData';
import { Reveal, ActionButton } from '../components/MotionPrimitives';

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  automotive: CarFront,
  agriculture: Sprout,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry Specialisation"
        title="B2B Marketing Built Around"
        highlight="Three Core Sectors."
        subtitle="Generic marketing frameworks fall short in technical and channel-driven industries. Explore how FoxHouse Social structures growth for Manufacturing, Automotive, and Agro-based businesses."
        breadcrumbs={[{ label: 'Industries' }]}
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = INDUSTRY_ICONS[ind.id] || Factory;
            const isReversed = idx % 2 === 1;

            return (
              <Reveal key={ind.id}>
                <div className="rounded-3xl border border-warm-grey-dark bg-warm-grey/40 overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div
                    className={`lg:col-span-5 relative min-h-[280px] ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={ind.image}
                      alt={ind.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:bg-none" />
                  </div>

                  <div
                    className={`lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="inline-flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-fox-copper text-white flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper">
                        Sector 0{idx + 1}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
                      {ind.name}
                    </h2>
                    <p className="mt-3 text-base text-slate-muted leading-relaxed">
                      {ind.shortDescription}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ind.keyCapabilities.map((cap) => (
                        <div key={cap} className="flex items-start gap-2 text-sm text-charcoal">
                          <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      <ActionButton to={ind.path} variant="dark" size="md">
                        Explore {ind.shortName} Solutions
                      </ActionButton>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
