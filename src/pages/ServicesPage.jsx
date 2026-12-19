import React from 'react';
import { Compass, Award, Globe, TrendingUp, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { SERVICES } from '../data/siteData';
import { Reveal, ActionButton } from '../components/MotionPrimitives';

const SERVICE_ICONS = {
  'strategy-consulting': Compass,
  'branding-communication': Award,
  'digital-presence-content': Globe,
  'demand-generation': TrendingUp,
  'sales-enablement': Layers,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrated Service Divisions"
        title="Five Disciplines. One"
        highlight="Aligned Growth Engine."
        subtitle="Every division at FoxHouse Social is engineered to work together—connecting strategic positioning with brand execution, digital authority, demand generation, and sales enablement."
        breadcrumbs={[{ label: 'Services' }]}
      >
        {/* Quick Jump Links */}
        <div className="flex flex-wrap gap-2.5">
          {SERVICES.map((svc) => (
            <a
              key={svc.id}
              href={`#${svc.id}`}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white/10 hover:bg-fox-copper text-white border border-white/15 transition-colors"
            >
              {svc.number}. {svc.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((svc, idx) => {
            const Icon = SERVICE_ICONS[svc.id] || Compass;

            return (
              <Reveal key={svc.id} delay={idx * 0.04}>
                <article
                  id={svc.id}
                  className="scroll-mt-28 rounded-3xl border border-warm-grey-dark bg-white shadow-card overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Division Summary */}
                    <div className="lg:col-span-5 bg-charcoal text-white p-8 sm:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-12 h-12 rounded-2xl bg-fox-copper text-white flex items-center justify-center">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="font-display text-2xl font-bold text-white/25">
                            {svc.number}
                          </span>
                        </div>

                        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow">
                          Service Division {svc.number}
                        </div>
                        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                          {svc.title}
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                          {svc.description}
                        </p>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/10">
                        <div className="text-xs font-semibold uppercase tracking-wider text-copper-glow mb-2">
                          Commercial Business Value
                        </div>
                        <p className="text-sm text-neutral-200 leading-relaxed">
                          {svc.businessValue}
                        </p>
                      </div>
                    </div>

                    {/* Right Scope & Deliverables */}
                    <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between bg-warm-grey/35">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper mb-4">
                            Core Capabilities
                          </h3>
                          <ul className="space-y-3">
                            {svc.keyServices.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-charcoal font-medium"
                              >
                                <ArrowRight className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper mb-4">
                            Key Deliverables
                          </h3>
                          <ul className="space-y-3">
                            {svc.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2.5 text-sm text-slate-muted"
                              >
                                <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-10 pt-6 border-t border-warm-grey-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <span className="text-xs text-slate-muted">
                          Customised to your industry vertical and internal team structure.
                        </span>
                        <ActionButton to="/contact" variant="dark" size="sm">
                          Enquire About {svc.title.split(' ')[0]}
                        </ActionButton>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner
        headline="Not Sure Which Division to Prioritise First?"
        description="A structured discovery conversation helps identify the highest-leverage gaps across your positioning, digital presence, and demand pipeline."
        buttonText="Schedule a Discovery Call"
      />
    </>
  );
}
