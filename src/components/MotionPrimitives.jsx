import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const EASE_LUXURY = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 mb-3.5">
          <span className="h-[2px] w-7 bg-fox-copper rounded-full" />
          <span
            className={`text-xs font-semibold uppercase tracking-[0.18em] ${
              isDark ? 'text-copper-glow' : 'text-fox-copper'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] ${
          isDark ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className="text-fox-copper">{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
            isDark ? 'text-neutral-300' : 'text-slate-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ActionButton({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  icon = true,
  className = '',
  type = 'button',
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 font-semibold rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fox-copper focus-visible:ring-offset-2';

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-6 py-3 text-sm sm:text-[15px]',
    lg: 'px-7 py-3.5 text-base',
  };

  const variants = {
    primary:
      'bg-fox-copper text-white hover:bg-deep-copper shadow-copper hover:shadow-lg hover:-translate-y-0.5',
    dark:
      'bg-charcoal text-white hover:bg-fox-copper shadow-sm hover:shadow-md hover:-translate-y-0.5',
    outlineDark:
      'border border-charcoal/20 text-charcoal bg-white hover:border-fox-copper hover:text-fox-copper hover:-translate-y-0.5',
    outlineLight:
      'border border-white/25 text-white bg-white/5 hover:bg-white hover:text-charcoal hover:-translate-y-0.5',
    ghost:
      'text-fox-copper hover:text-deep-copper px-0 py-1',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
