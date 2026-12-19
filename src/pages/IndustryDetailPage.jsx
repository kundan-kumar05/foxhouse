import React from 'react';
import { Link } from 'react-router-dom';
import {
  Factory,
  CarFront,
  Sprout,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { INDUSTRIES, SERVICES } from '../data/siteData';
import { Reveal, SectionHeader, ActionButton } from '../components/MotionPrimitives';

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  automotive: CarFront,
  agriculture: Sprout,
};

export default function IndustryDetailPage({ industryId }) {
  const industry = INDUSTRIES.find((i) => i.id === industryId) || INDUSTRIES[0];
  const Icon = INDUSTRY_ICONS[industry.id] || Factory;
  const otherIndustries = INDUSTRIES.filter((i) => i.id !== industry.id);

  return (
    <>
      <PageHero
        eyebrow={`${industry.name} Practice`}
        title={industry.heroHeadline}
        subtitle={industry.heroSubtext}
        breadcrumbs={[
          { label: 'Industries', to: '/industries' },
          { label: industry.shortName },
        ]}
      >
        <div className="flex flex-wrap gap-4">
          <ActionButton to="/contact" variant="primary" size="lg">
            Discuss Your {industry.shortName} Goals
          </ActionButton>
          <ActionButton to="/services" variant="outlineLight" size="lg">
            View Service Divisions
          </ActionButton>
        </div>
      </PageHero>

      {/* Industry Visual Banner */}
      <section className="bg-charcoal pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/7] min-h-[260px]">
              <img
                src={industry.image}
                alt={industry.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-fox-copper text-white flex items-center justify-center shadow-lg">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-copper-glow">
                    Core Focus Areas
                  </div>
                  <div className="font-display text-lg sm:text-xl font-bold text-white">
                    {industry.tagline}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Business Marketing Challenges */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Market Reality"
              title="Key Marketing Challenges in"
              highlight={industry.shortName}
              subtitle="Understanding the commercial and communication bottlenecks that slow down growth across the value chain."
              className="mb-12"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.challenges.map((ch, idx) => (
              <Reveal key={ch.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-warm-grey-dark bg-warm-grey/45 p-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fox-copper mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Challenge 0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-charcoal">
                    {ch.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-muted leading-relaxed">
                    {ch.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FoxHouse Social's Solutions */}
      <section className="py-20 lg:py-24 bg-warm-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Solutions"
              title="How FoxHouse Social Builds"
              highlight="Commercial Advantage."
              subtitle="Integrated marketing systems built specifically around your buyers, technical standards, and partner networks."
              className="mb-12"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.solutions.map((sol, idx) => (
              <Reveal key={sol.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-warm-grey-dark bg-white p-7 shadow-card">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fox-copper mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Solution 0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-charcoal">
                    {sol.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-muted leading-relaxed">
                    {sol.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Specific Approach & Relevant Service Offerings */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Industry-Specific Approach */}
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeader
                  eyebrow="Execution Methodology"
                  title="Industry-Specific"
                  highlight="Marketing Approach."
                  className="mb-8"
                />
              </Reveal>

              <div className="space-y-4">
                {industry.approachSteps.map((step, idx) => (
                  <Reveal key={step} delay={idx * 0.06}>
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-warm-grey-dark bg-warm-grey/40">
                      <span className="w-9 h-9 rounded-full bg-fox-copper text-white font-display text-sm font-bold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm sm:text-base text-charcoal leading-relaxed pt-1">
                        {step}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Relevant Service Offerings */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="rounded-3xl bg-charcoal text-white p-7 sm:p-8 border border-charcoal-border">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-glow mb-3">
                    <Layers className="w-4 h-4" />
                    <span>Relevant Services</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-5">
                    Capabilities Deployed for {industry.shortName}
                  </h3>

                  <div className="space-y-3">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        to={`/services#${svc.id}`}
                        className="flex items-center justify-between p-3.5 rounded-xl bg-charcoal-light border border-white/10 hover:border-fox-copper transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-display text-xs font-bold text-copper-glow">
                            {svc.number}
                          </span>
                          <span className="text-sm font-medium text-white group-hover:text-copper-glow transition-colors">
                            {svc.title}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-fox-copper transition-colors" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                      Core {industry.shortName} Focus
                    </div>
                    <ul className="space-y-2">
                      {industry.keyCapabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-sm text-neutral-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-fox-copper" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Explore Other Industries */}
          <div className="mt-20 pt-12 border-t border-warm-grey-dark">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper mb-4">
              Explore Other Sectors
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherIndustries.map((other) => (
                <Link
                  key={other.id}
                  to={other.path}
                  className="group flex items-center justify-between p-6 rounded-2xl border border-warm-grey-dark hover:border-fox-copper bg-warm-grey/40 hover:bg-white transition-all"
                >
                  <div>
                    <div className="font-display text-lg font-bold text-charcoal group-hover:text-fox-copper transition-colors">
                      {other.name}
                    </div>
                    <div className="text-sm text-slate-muted mt-1">{other.tagline}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-fox-copper shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        headline={`Ready to Elevate Your ${industry.shortName} Market Presence?`}
        description="Let's discuss your business requirements, buyer ecosystem, and priority growth markets."
        buttonText="Discuss Business Requirements"
      />
    </>
  );
}
