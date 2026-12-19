import React from 'react';
import { Compass, Layers, Target, Handshake, ShieldCheck, Building2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { Reveal, SectionHeader, ActionButton } from '../components/MotionPrimitives';
import FoxHouseLogo from '../components/FoxHouseLogo';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About FoxHouse Social"
        title="Connecting Industrial Capability With"
        highlight="Market Recognition."
        subtitle="FoxHouse Social is a B2B integrated marketing and business growth partner built specifically for Manufacturing, Automotive, and Agriculture & Agro-based enterprises."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Who We Are & What We Do */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <SectionHeader
                  eyebrow="Who We Are"
                  title="A Strategic Growth Partner for"
                  highlight="Real-Economy Businesses."
                />
                <div className="mt-5 space-y-4 text-base text-slate-muted leading-relaxed">
                  <p>
                    Across manufacturing plants, automotive supply chains, and
                    agro-industrial businesses, operational capability frequently outpaces
                    market visibility. Strong engineering, reliable production, and
                    dependable products often remain under-represented in how a business
                    presents itself to buyers, OEMs, and channel partners.
                  </p>
                  <p>
                    FoxHouse Social exists to bridge that gap. We operate as an
                    integrated B2B marketing consultancy—combining commercial strategy,
                    brand clarity, digital architecture, demand generation, and sales
                    enablement under one cohesive team.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-warm-grey-dark bg-warm-grey p-8 sm:p-10 space-y-6">
                  <FoxHouseLogo theme="light" showTagline size="md" />
                  <div className="h-[1px] bg-warm-grey-dark" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-charcoal">
                      What We Do
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-muted leading-relaxed">
                      We help B2B organisations strengthen their corporate positioning,
                      articulate technical and product value clearly, elevate their
                      digital presence, empower dealer and distributor networks, and build
                      disciplined demand pipelines.
                    </p>
                  </div>
                  <div className="pt-2">
                    <ActionButton to="/services" variant="dark" size="sm">
                      Explore Our 5 Service Divisions
                    </ActionButton>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning & Core Philosophy */}
      <section className="py-20 lg:py-24 bg-warm-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Positioning & Philosophy"
              title="Strategy Before Execution."
              highlight="Industry Context Before Campaigns."
              subtitle="Our philosophy is rooted in commercial clarity—ensuring marketing functions as a serious business growth system rather than disconnected creative activity."
              className="mb-14"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              {
                icon: Target,
                title: 'Our Positioning',
                desc: 'We are not a generalist consumer agency. We focus deliberately on industrial, automotive, and agro-based B2B businesses where buying decisions involve technical evaluation, long relationships, and multi-tier networks.',
              },
              {
                icon: Compass,
                title: 'Core Philosophy',
                desc: 'Every deliverable starts with understanding the business model, customer economics, and sales cycle. Aesthetics and content only perform when anchored in sound commercial strategy.',
              },
              {
                icon: Building2,
                title: 'Industry-Focused Marketing',
                desc: 'From CNC tolerances and OEM procurement standards to seasonal agro-dealer cycles, we tailor communication to the real operational dynamics of each sector.',
              },
              {
                icon: Layers,
                title: 'Integrated Marketing Solutions',
                desc: 'Instead of managing separate brand, website, SEO, and performance vendors, FoxHouse Social aligns all five disciplines under one roadmap and shared standard.',
              },
              {
                icon: Handshake,
                title: 'Integrated Growth Partnership',
                desc: 'We work as an extended marketing department alongside founders, commercial directors, and sales teams—maintaining continuity from strategy through execution.',
              },
              {
                icon: ShieldCheck,
                title: 'Business-Oriented Communication',
                desc: 'We replace generic buzzwords with clear, credible value propositions designed for engineering heads, procurement leads, distributors, and enterprise buyers.',
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl bg-white border border-warm-grey-dark p-7 shadow-card">
                    <div className="w-11 h-11 rounded-2xl bg-warm-grey text-fox-copper flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-charcoal">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-muted leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
