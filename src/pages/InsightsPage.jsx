import React, { useState } from 'react';
import { BookOpen, ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { INSIGHTS } from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';

const CATEGORIES = ['All', 'Manufacturing', 'Demand Generation', 'Channel Growth', 'Agriculture & Agro'];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageHero
        eyebrow="Insights & Editorial"
        title="B2B Marketing Perspectives for"
        highlight="Industrial & Agro Leaders."
        subtitle="Explore frameworks and practical viewpoints on positioning, B2B lead generation, and dealer network enablement."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Illustrative Sample Notice */}
          <Reveal>
            <div className="mb-10 rounded-2xl border border-fox-copper/25 bg-warm-grey px-5 py-4 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-fox-copper shrink-0 mt-0.5" />
              <p className="text-sm text-charcoal/85 leading-relaxed">
                <span className="font-semibold text-charcoal">Editorial Note:</span> The
                articles below are <span className="font-semibold">illustrative sample briefs</span>{' '}
                demonstrating FoxHouse Social&apos;s editorial structure and topic focus until
                full long-form publications are released.
              </p>
            </div>
          </Reveal>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  selectedCategory === cat
                    ? 'bg-charcoal text-white border-charcoal'
                    : 'bg-warm-grey/60 text-charcoal border-warm-grey-dark hover:border-fox-copper'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.06}>
                <article
                  id={post.id}
                  className="h-full scroll-mt-28 flex flex-col rounded-3xl border border-warm-grey-dark bg-white overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-fox-copper text-white text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-7 sm:p-8 flex-1 flex flex-col">
                    <div className="text-xs font-semibold uppercase tracking-wider text-fox-copper">
                      {post.readTime}
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-charcoal leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-muted leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 pt-5 border-t border-warm-grey-dark space-y-2 flex-1">
                      <div className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-2">
                        Key Discussion Points
                      </div>
                      {post.keyTakeaways.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(post)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-fox-copper hover:text-deep-copper transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Open Illustrative Brief</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Brief Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl relative">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close sample article"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-fox-copper hover:text-white flex items-center justify-center shadow transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-56 w-full overflow-hidden">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-9 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-fox-copper/10 text-fox-copper text-xs font-semibold">
                  {activeArticle.category}
                </span>
                <span className="text-xs font-medium text-slate-muted">
                  {activeArticle.readTime}
                </span>
              </div>

              <h3
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-charcoal leading-tight"
              >
                {activeArticle.title}
              </h3>

              <p className="text-base text-slate-muted leading-relaxed">
                {activeArticle.excerpt}
              </p>

              <div className="rounded-2xl bg-warm-grey p-5 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-fox-copper">
                  Illustrative Outline &amp; Strategic Takeaways
                </div>
                <ul className="space-y-2.5">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckCircle2 className="w-4 h-4 text-fox-copper shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-slate-muted italic">
                Note: This preview is an illustrative sample summary created as a
                content structure placeholder prior to publishing full editorial articles.
              </p>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
