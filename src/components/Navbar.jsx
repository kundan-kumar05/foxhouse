import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, Factory, CarFront, Sprout, Layers } from 'lucide-react';
import FoxHouseLogo from './FoxHouseLogo';
import { INDUSTRIES, SERVICES } from '../data/siteData';

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  automotive: CarFront,
  agriculture: Sprout,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isLightHeader = scrolled || mobileOpen;

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isLightHeader
        ? isActive
          ? 'text-fox-copper'
          : 'text-charcoal/85 hover:text-fox-copper'
        : isActive
        ? 'text-copper-glow'
        : 'text-white/90 hover:text-white'
    }`;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-warm-grey-dark shadow-sm py-3'
          : 'bg-charcoal/75 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="FoxHouse Social Home">
            <FoxHouseLogo theme={isLightHeader ? 'light' : 'dark'} size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Industries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('industries')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'industries' ? null : 'industries')
                }
                aria-expanded={openDropdown === 'industries'}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                  location.pathname.startsWith('/industries')
                    ? isLightHeader
                      ? 'text-fox-copper'
                      : 'text-copper-glow'
                    : isLightHeader
                    ? 'text-charcoal/85 hover:text-fox-copper'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'industries' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'industries' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-3 w-80"
                  >
                    <div className="bg-white rounded-2xl border border-warm-grey-dark shadow-card-hover p-2.5 text-charcoal">
                      <Link
                        to="/industries"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-warm-grey transition-colors mb-1 border-b border-warm-grey-dark/60 pb-3"
                      >
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-fox-copper">
                            Sector Overview
                          </div>
                          <div className="text-sm font-semibold text-charcoal">
                            All Industries We Serve
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-fox-copper" />
                      </Link>
                      {INDUSTRIES.map((ind) => {
                        const Icon = INDUSTRY_ICONS[ind.id] || Factory;
                        return (
                          <Link
                            key={ind.id}
                            to={ind.path}
                            className="flex items-start gap-3 px-3.5 py-2.5 rounded-xl hover:bg-warm-grey transition-colors group"
                          >
                            <div className="mt-0.5 p-2 rounded-lg bg-warm-grey group-hover:bg-fox-copper group-hover:text-white text-fox-copper transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-charcoal group-hover:text-fox-copper transition-colors">
                                {ind.shortName}
                              </div>
                              <div className="text-xs text-slate-muted line-clamp-1">
                                {ind.tagline}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'services' ? null : 'services')
                }
                aria-expanded={openDropdown === 'services'}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                  location.pathname.startsWith('/services')
                    ? isLightHeader
                      ? 'text-fox-copper'
                      : 'text-copper-glow'
                    : isLightHeader
                    ? 'text-charcoal/85 hover:text-fox-copper'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-3 w-[22rem]"
                  >
                    <div className="bg-white rounded-2xl border border-warm-grey-dark shadow-card-hover p-2.5 text-charcoal">
                      <Link
                        to="/services"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-warm-grey transition-colors mb-1 border-b border-warm-grey-dark/60 pb-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <Layers className="w-4 h-4 text-fox-copper" />
                          <span className="text-sm font-semibold text-charcoal">
                            All 5 Integrated Divisions
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-fox-copper" />
                      </Link>
                      {SERVICES.map((svc) => (
                        <Link
                          key={svc.id}
                          to={`/services#${svc.id}`}
                          className="flex items-start gap-3 px-3.5 py-2 rounded-xl hover:bg-warm-grey transition-colors group"
                        >
                          <span className="text-xs font-display font-bold text-fox-copper mt-0.5">
                            {svc.number}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-charcoal group-hover:text-fox-copper transition-colors">
                              {svc.title}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/approach" className={navLinkClass}>
              Our Approach
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              Insights
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-fox-copper hover:bg-deep-copper text-white text-sm font-semibold px-5 py-2.5 transition-all duration-300 shadow-copper hover:-translate-y-0.5"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isLightHeader
                  ? 'text-charcoal hover:bg-warm-grey'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-warm-grey-dark overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-1 max-h-[82vh] overflow-y-auto">
              <Link
                to="/"
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
              >
                About Us
              </Link>

              {/* Mobile Industries Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(mobileExpanded === 'industries' ? null : 'industries')
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'industries' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileExpanded === 'industries' && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    <Link
                      to="/industries"
                      className="block px-3 py-2 rounded-lg text-sm font-semibold text-fox-copper hover:bg-warm-grey"
                    >
                      All Industries
                    </Link>
                    {INDUSTRIES.map((ind) => (
                      <Link
                        key={ind.id}
                        to={ind.path}
                        className="block px-3 py-2 rounded-lg text-sm text-charcoal/85 hover:bg-warm-grey"
                      >
                        {ind.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(mobileExpanded === 'services' ? null : 'services')
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileExpanded === 'services' && (
                  <div className="pl-4 pr-2 py-1 space-y-1">
                    <Link
                      to="/services"
                      className="block px-3 py-2 rounded-lg text-sm font-semibold text-fox-copper hover:bg-warm-grey"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        to={`/services#${svc.id}`}
                        className="block px-3 py-2 rounded-lg text-sm text-charcoal/85 hover:bg-warm-grey"
                      >
                        {svc.number}. {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/approach"
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
              >
                Our Approach
              </Link>
              <Link
                to="/insights"
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
              >
                Insights
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2.5 rounded-xl text-base font-medium text-charcoal hover:bg-warm-grey"
              >
                Contact Us
              </Link>

              <div className="pt-3">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-fox-copper hover:bg-deep-copper text-white text-sm font-semibold px-5 py-3 transition-colors"
                >
                  <span>Let&apos;s Talk Growth</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
