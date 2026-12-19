import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE_LUXURY } from './MotionPrimitives';

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumbs = [],
  children,
}) {
  return (
    <section className="relative bg-charcoal text-white pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-fox-copper/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <React.Fragment key={crumb.label}>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-copper-glow font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_LUXURY }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-[2px] w-7 bg-fox-copper rounded-full" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-glow">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] text-white">
            {title}{' '}
            {highlight && <span className="text-fox-copper">{highlight}</span>}
          </h1>

          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
