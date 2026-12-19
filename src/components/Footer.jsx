import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Globe, Mail, X } from 'lucide-react';
import FoxHouseLogo from './FoxHouseLogo';
import { BRAND, INDUSTRIES, SERVICES } from '../data/siteData';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-charcoal text-white border-t border-charcoal-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="FoxHouse Social Home" className="inline-block">
              <FoxHouseLogo theme="dark" size="md" />
            </Link>
            <p className="font-display text-lg font-semibold text-white tracking-tight">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              B2B integrated marketing and business growth consultancy dedicated to
              Manufacturing, Automotive, and Agriculture &amp; Agro-based industries.
            </p>

            {/* Social Media Placeholders */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BRAND.contact.linkedinHref}
                onClick={(e) => {
                  e.preventDefault();
                }}
                title="LinkedIn Placeholder"
                aria-label="FoxHouse Social LinkedIn (Placeholder)"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:border-fox-copper hover:bg-fox-copper hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                title="Contact FoxHouse Social"
                aria-label="Email Contact Form"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:border-fox-copper hover:bg-fox-copper hover:text-white transition-all"
              >
                <Mail className="w-4 h-4" />
              </Link>
              <Link
                to="/insights"
                title="Industry Insights"
                aria-label="Industry Insights"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:border-fox-copper hover:bg-fox-copper hover:text-white transition-all"
              >
                <Globe className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow mb-4">
              Industries
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/industries" className="hover:text-white transition-colors">
                  All Industries Overview
                </Link>
              </li>
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <Link to={ind.path} className="hover:text-white transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-glow mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services#${svc.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>&copy; {new Date().getFullYear()} FoxHouse Social. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-white transition-colors underline underline-offset-4"
            >
              Privacy Policy
            </button>
            <Link to="/contact" className="hover:text-white transition-colors">
              Book a Discovery Call
            </Link>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div className="bg-white text-charcoal rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Close privacy policy"
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-warm-grey text-slate-muted hover:text-charcoal transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-xs font-semibold uppercase tracking-widest text-fox-copper mb-2">
              Legal Notice
            </div>
            <h3 id="privacy-title" className="font-display text-2xl font-bold text-charcoal mb-4">
              Privacy Policy
            </h3>
            <div className="space-y-3 text-sm text-slate-muted leading-relaxed">
              <p>
                Information submitted through the FoxHouse Social contact form—including
                your name, company details, business email, phone number, and project
                requirements—is used solely to evaluate and respond to your business
                inquiry.
              </p>
              <p>
                This website is configured with frontend validation and demonstration
                placeholders until live corporate contact endpoints and legal entity
                registrations are connected.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 rounded-full bg-charcoal text-white text-sm font-semibold hover:bg-fox-copper transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
