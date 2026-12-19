import React from 'react';
import { MessageSquare, Target, Compass } from 'lucide-react';
import PageHero from '../components/PageHero';
import ContactFormSection from '../components/ContactFormSection';
import { Reveal } from '../components/MotionPrimitives';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact FoxHouse Social"
        title="Your Next Stage of Growth Starts With a"
        highlight="Conversation."
        subtitle="Let's understand your business, your market and your growth ambitions. Together, we'll build a marketing approach that moves your business forward."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* What to expect from a discovery call */}
      <section className="py-12 bg-white border-b border-warm-grey-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: '1. Business & Industry Context',
                desc: 'We listen to how your products, buyers, and dealer or OEM channels operate today.',
              },
              {
                icon: Target,
                title: '2. Growth Bottleneck Review',
                desc: 'Identify where positioning, digital visibility, or demand workflows are holding back opportunity.',
              },
              {
                icon: Compass,
                title: '3. Practical Next Steps',
                desc: 'Leave with a clear view of how an integrated marketing roadmap could support your targets.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-warm-grey/60 border border-warm-grey-dark">
                    <div className="w-10 h-10 rounded-xl bg-fox-copper text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-muted">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ContactFormSection />
    </>
  );
}
