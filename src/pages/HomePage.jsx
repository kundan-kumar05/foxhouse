import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Factory,
  CarFront,
  Sprout,
  Compass,
  Award,
  Globe,
  TrendingUp,
  Layers,
  Check,
  X as XIcon,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  INDUSTRIES,
  SERVICES,
  WHY_FOXHOUSE_POINTS,
  COMPARISON,
  INSIGHTS,
} from '../data/siteData';
import {
  Reveal,
  SectionHeader,
  ActionButton,
  EASE_LUXURY,
} from '../components/MotionPrimitives';
import GrowthFramework from '../components/GrowthFramework';
import CtaBanner from '../components/CtaBanner';
import ContactFormSection from '../components/ContactFormSection';

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  automotive: CarFront,
  agriculture: Sprout,
};

const SERVICE_ICONS = {
  'strategy-consulting': Compass,
  'branding-communication': Award,
  'digital-presence-content': Globe,
  'demand-generation': TrendingUp,
  'sales-enablement': Layers,
};

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-charcoal text-white pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background architectural grid & subtle motion geometry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.06, 1], opacity: [0.16, 0.24, 0.16] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-24 w-[36rem] h-[36rem] rounded-full bg-fox-copper blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 right-[8%] w-72 h-72 border border-fox-copper/25 rounded-3xl rotate-12 hidden lg:block"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow"
              >
                <span className="w-2 h-2 rounded-full bg-fox-copper" />
                <span>B2B Integrated Marketing &amp; Growth Agency</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_LUXURY }}
                className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white"
              >
                Your Business Has the Capability.{' '}
                <span className="text-fox-copper">
                  We&apos;ll Help the Market Recognise It.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_LUXURY }}
                className="text-base sm:text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-2xl"
              >
                We help manufacturing, automotive and agro-based businesses
                strengthen their market presence, communicate their value and create
                new growth opportunities.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_LUXURY }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <ActionButton to="/services" variant="primary" size="lg">
                  Explore Our Solutions
                </ActionButton>
                <ActionButton to="/contact" variant="outlineLight" size="lg">
                  Let&apos;s Talk Growth
                </ActionButton>
              </motion.div>

              {/* Sector Focus Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-xl"
              >
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind.id}
                    to={ind.path}
                    className="group block focus:outline-none"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-copper-glow group-hover:text-white transition-colors">
                      Sector Focus
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white group-hover:text-copper-glow transition-colors flex items-center gap-1">
                      <span className="truncate">{ind.shortName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                    </div>
                  </Link>
                ))}
              </motion.div>
            </div>

            {/* Hero Architectural Visual Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_LUXURY }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-white/15 bg-charcoal-light p-3 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src="/images/manufacturing.jpg"
                    alt="Precision manufacturing and industrial robotics facility"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper-glow">
                        Integrated B2B Growth
                      </div>
                      <div className="font-display text-lg font-bold text-white mt-0.5">
                        Strategy &bull; Brand &bull; Demand
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-fox-copper text-white text-xs font-semibold">
                      3 Core Sectors
                    </span>
                  </div>
                </div>

                {/* Two mini sector preview cards underneath */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <Link
                    to="/industries/automotive"
                    className="group relative rounded-xl overflow-hidden aspect-[16/10] border border-white/10"
                  >
                    <img
                      src="/images/automotive.jpg"
                      alt="Automotive and EV engineering studio"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-charcoal/55 group-hover:bg-charcoal/40 transition-colors" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white flex items-center justify-between">
                      <span>Automotive &amp; EV</span>
                      <ArrowRight className="w-3.5 h-3.5 text-copper-glow" />
                    </div>
                  </Link>

                  <Link
                    to="/industries/agriculture"
                    className="group relative rounded-xl overflow-hidden aspect-[16/10] border border-white/10"
                  >
                    <img
                      src="/images/agriculture.jpg"
                      alt="Modern precision agriculture operations"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-charcoal/55 group-hover:bg-charcoal/40 transition-colors" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-xs font-semibold text-white flex items-center justify-between">
                      <span>Agro-Based</span>
                      <ArrowRight className="w-3.5 h-3.5 text-copper-glow" />
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal>
              <SectionHeader
                eyebrow="Industry Specialisation"
                title="Marketing Built Around"
                highlight="Your Industry."
                subtitle="We focus exclusively on real-economy B2B sectors where technical credibility, buyer trust, and channel networks drive commercial growth."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ActionButton to="/industries" variant="outlineDark" size="sm">
                View Sector Overview
              </ActionButton>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = INDUSTRY_ICONS[ind.id] || Factory;
              return (
                <Reveal key={ind.id} delay={idx * 0.08}>
                  <article className="h-full flex flex-col rounded-3xl border border-warm-grey-dark bg-white overflow-hidden shadow-card hover:shadow-card-hover hover:border-fox-copper/40 transition-all duration-300 group">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={ind.image}
                        alt={ind.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/15 to-transparent" />
                      <div className="absolute bottom-4 left-5 flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-fox-copper text-white flex items-center justify-center shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-display text-xl font-bold text-white">
                          {ind.shortName}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col">
                      <h3 className="font-display text-xl font-bold text-charcoal">
                        {ind.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-muted leading-relaxed">
                        {ind.shortDescription}
                      </p>

                      <ul className="mt-5 pt-5 border-t border-warm-grey-dark space-y-2.5 flex-1">
                        {ind.keyCapabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-charcoal/90"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-fox-copper mt-2 shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 pt-2">
                        <ActionButton
                          to={ind.path}
                          variant="outlineDark"
                          size="sm"
                          className="w-full justify-between"
                        >
                          Explore Industry
                        </ActionButton>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT FOXHOUSE SOCIAL SECTION */}
      <section className="py-20 lg:py-28 bg-warm-grey bg-warm-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <SectionHeader
                  eyebrow="About FoxHouse Social"
                  title="We Connect Business Strategy With"
                  highlight="Marketing Execution."
                  subtitle="FoxHouse Social is an integrated marketing partner helping manufacturing, automotive and agro-based businesses build stronger brands, improve market visibility and create new business opportunities."
                />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <ActionButton to="/about" variant="dark" size="md">
                    Discover Who We Are
                  </ActionButton>
                  <ActionButton to="/approach" variant="outlineDark" size="md">
                    See How We Work
                  </ActionButton>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.12}>
                <div className="bg-white rounded-3xl border border-warm-grey-dark p-7 sm:p-9 shadow-card space-y-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper mb-2">
                    Our Core Pillars
                  </div>
                  {[
                    {
                      title: 'Industry-focused marketing',
                      desc: 'Tailored to industrial buyers, OEM supply chains, and regional dealer networks.',
                    },
                    {
                      title: 'Strategy before execution',
                      desc: 'Clear commercial positioning and market priorities before launching campaigns.',
                    },
                    {
                      title: 'Integrated marketing solutions',
                      desc: 'Brand, website, content, demand, and sales enablement operating seamlessly together.',
                    },
                    {
                      title: 'Business-oriented communication',
                      desc: 'Narratives engineered to earn confidence from technical and commercial decision-makers.',
                    },
                    {
                      title: 'One extended marketing team',
                      desc: 'A cohesive partner working directly alongside your leadership and sales organisation.',
                    },
                  ].map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-3.5 rounded-2xl hover:bg-warm-grey/70 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-xl bg-fox-copper/10 text-fox-copper font-display text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-charcoal">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-muted mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal>
              <SectionHeader
                eyebrow="Integrated Capabilities"
                title="Five Service Divisions Built for"
                highlight="Commercial Momentum."
                subtitle="From strategic positioning to sales-ready demand generation, every capability works together under one unified growth framework."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ActionButton to="/services" variant="outlineDark" size="sm">
                Explore All Services
              </ActionButton>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICONS[svc.id] || Compass;
              return (
                <Reveal
                  key={svc.id}
                  delay={idx * 0.06}
                  className={idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
                >
                  <div className="h-full flex flex-col rounded-3xl border border-warm-grey-dark bg-white p-7 sm:p-8 shadow-card hover:shadow-card-hover hover:border-fox-copper/50 transition-all duration-300 group">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-warm-grey text-fox-copper group-hover:bg-fox-copper group-hover:text-white transition-colors flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-display text-sm font-bold text-slate-muted/60 group-hover:text-fox-copper transition-colors">
                        {svc.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-charcoal">
                      {svc.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-muted leading-relaxed">
                      {svc.shortDesc}
                    </p>

                    <ul className="mt-5 pt-5 border-t border-warm-grey-dark space-y-2 flex-1">
                      {svc.keyServices.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <Check className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        to={`/services#${svc.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-fox-copper hover:text-deep-copper group/link"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            {/* Integrated Partnership Card filling the 6th grid slot cleanly on lg */}
            <Reveal delay={0.3}>
              <div className="h-full flex flex-col justify-between rounded-3xl bg-charcoal text-white p-7 sm:p-8 border border-charcoal-border">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-glow mb-4">
                    <Sparkles className="w-4 h-4" />
                    <span>Unified Retainer Model</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold leading-snug">
                    Need an Integrated Growth Partner Instead of Disconnected Vendors?
                  </h3>
                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                    We combine consulting, branding, digital presence, demand generation,
                    and sales enablement into one coordinated team.
                  </p>
                </div>

                <div className="mt-8">
                  <ActionButton to="/contact" variant="primary" size="md" className="w-full">
                    Discuss Your Requirements
                  </ActionButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. GROWTH FRAMEWORK (Interactive Horizontal Desktop / Vertical Mobile) */}
      <GrowthFramework />

      {/* 6. WHY FOXHOUSE SOCIAL + COMPARISON */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Split: 6 Reasons */}
            <div className="lg:col-span-6 space-y-8">
              <Reveal>
                <SectionHeader
                  eyebrow="Why FoxHouse Social"
                  title="Built for B2B Depth, Not"
                  highlight="Generic Marketing Noise."
                  subtitle="Industrial and agro-based enterprises require strategic precision, technical fluency, and commercial accountability."
                />
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_FOXHOUSE_POINTS.map((pt, idx) => (
                  <Reveal key={pt.title} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl border border-warm-grey-dark bg-warm-grey/45 p-5 hover:bg-white hover:shadow-card transition-all">
                      <ShieldCheck className="w-5 h-5 text-fox-copper mb-3" />
                      <h3 className="font-display text-base font-bold text-charcoal">
                        {pt.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-muted leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right Split: Clean Comparison Table */}
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-warm-grey-dark bg-warm-grey p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-fox-copper">
                      Approach Comparison
                    </div>
                    <h3 className="font-display text-2xl font-bold text-charcoal mt-1">
                      Conventional Approach vs. FoxHouse Approach
                    </h3>
                  </div>

                  {/* Conventional */}
                  <div className="rounded-2xl bg-white border border-warm-grey-dark p-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-muted mb-4">
                      Conventional Approach
                    </div>
                    <ul className="space-y-3">
                      {COMPARISON.conventional.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-muted"
                        >
                          <span className="w-5 h-5 rounded-full bg-warm-grey flex items-center justify-center shrink-0 mt-0.5 text-slate-muted">
                            <XIcon className="w-3.5 h-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* FoxHouse Approach */}
                  <div className="rounded-2xl bg-charcoal text-white border border-charcoal-border p-6 shadow-lg">
                    <div className="text-xs font-semibold uppercase tracking-wider text-copper-glow mb-4">
                      FoxHouse Approach
                    </div>
                    <ul className="space-y-3">
                      {COMPARISON.foxhouse.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-neutral-100"
                        >
                          <span className="w-5 h-5 rounded-full bg-fox-copper flex items-center justify-center shrink-0 mt-0.5 text-white">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES SHOWCASE */}
      <section className="py-20 lg:py-24 bg-warm-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Industries Showcase"
              title="Where Real-Economy Capabilities"
              highlight="Meet Market Demand."
              subtitle="Visualising the sectors we help elevate across domestic and international B2B markets."
              align="center"
              className="mb-14"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Manufacturing Large Showcase */}
            <Reveal className="lg:col-span-7">
              <Link
                to="/industries/manufacturing"
                className="group relative block rounded-3xl overflow-hidden aspect-[16/10] lg:aspect-auto lg:h-[460px] shadow-card"
              >
                <img
                  src="/images/manufacturing.jpg"
                  alt="Manufacturing and industrial products showcase"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-fox-copper text-white text-xs font-semibold mb-3">
                      01 &bull; Manufacturing &amp; Industrial
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      Manufacturing &amp; Industrial Products
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-300 max-w-md">
                      Precision engineering, machinery, industrial components, and B2B plant capabilities.
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-full bg-white text-charcoal group-hover:bg-fox-copper group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* Automotive + Agriculture Stacked Right */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <Reveal delay={0.08}>
                <Link
                  to="/industries/automotive"
                  className="group relative block rounded-3xl overflow-hidden h-[218px] shadow-card"
                >
                  <img
                    src="/images/automotive.jpg"
                    alt="Automotive and EV ecosystem showcase"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-copper-glow">
                        02 &bull; Automotive &amp; Mobility
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-0.5">
                        Automotive &amp; EV Ecosystem
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/95 text-charcoal group-hover:bg-fox-copper group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>

              <Reveal delay={0.14}>
                <Link
                  to="/industries/agriculture"
                  className="group relative block rounded-3xl overflow-hidden h-[218px] shadow-card"
                >
                  <img
                    src="/images/agriculture.jpg"
                    alt="Agriculture and agro-based businesses showcase"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-copper-glow">
                        03 &bull; Agribusiness
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-0.5">
                        Agriculture &amp; Agro-Based Businesses
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/95 text-charcoal group-hover:bg-fox-copper group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSIGHTS SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <SectionHeader
                eyebrow="Insights & Perspectives"
                title="Industry Thinking &"
                highlight="Growth Perspectives."
                subtitle="Illustrative sample editorial articles demonstrating how FoxHouse Social explores B2B growth across our core sectors."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ActionButton to="/insights" variant="outlineDark" size="sm">
                View All Insights
              </ActionButton>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.06}>
                <article className="h-full flex flex-col rounded-2xl border border-warm-grey-dark bg-white overflow-hidden shadow-card hover:shadow-card-hover hover:border-fox-copper/40 transition-all duration-300 group">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal/85 text-white text-[11px] font-semibold">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-fox-copper">
                      {post.readTime}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-charcoal leading-snug group-hover:text-fox-copper transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-muted leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-warm-grey-dark">
                      <Link
                        to={`/insights#${post.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-fox-copper transition-colors"
                      >
                        <span>Read Sample Brief</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <CtaBanner />

      {/* 10. CONTACT SECTION */}
      <ContactFormSection compact />
    </>
  );
}
