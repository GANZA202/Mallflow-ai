import React, { useState } from 'react';
import { 
  Building2, Sparkles, ArrowRight, ShieldCheck, Zap, BarChart3, 
  Store, Users, Check, ChevronDown, ChevronUp, Star, Play, 
  MapPin, Globe, CreditCard, Layers, Clock
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { useAuth } from '../../context/AuthContext';

export const LandingView: React.FC = () => {
  const { t } = useI18n();
  const { setActiveView } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stats = [
    { label: t('landing.stats.occupancy'), value: '98.4%', change: '+3.2% YOY' },
    { label: t('landing.stats.footfall'), value: '1.42M+', change: 'Visitors/mo' },
    { label: t('landing.stats.shops'), value: '240+', change: 'Retail Units' },
    { label: t('landing.stats.gmv'), value: '$48.2M', change: 'Annual Sales' },
  ];

  const features = [
    {
      icon: Store,
      title: 'Interactive Floor & Shop Intelligence',
      desc: 'Real-time spatial tracking across all levels, ground plazas, luxury wings, and food courts with instant tenancy indicators.',
    },
    {
      icon: BarChart3,
      title: 'Footfall & Heatmap Analytics',
      desc: 'AI-driven visitor entry counts, dwell time metrics, and peak weekend traffic forecasts to optimize tenant rental rates.',
    },
    {
      icon: CreditCard,
      title: 'Automated Lease & POS Sync',
      desc: 'Automated rent calculation, percentage sales sharing, wire transfer reconciliation, and instant invoice PDF generation.',
    },
    {
      icon: Users,
      title: 'Staff & Security Operations',
      desc: 'Roster security shifts, maintenance ticket dispatch, cleaner attendance logs, and automated payroll summaries.',
    },
    {
      icon: Layers,
      title: 'Atrium & Event Booking Engine',
      desc: 'Monetize central atriums, pop-up promotional spaces, and cinema halls with automated conflict-free calendar scheduling.',
    },
    {
      icon: Zap,
      title: 'Kiosk & Shared Stock Warehouse',
      desc: 'Barcode scanning optical engine, low stock threshold warnings, and integrated supplier reorder triggers.',
    }
  ];

  const faqs = [
    {
      q: 'How does MallFlow integrate with tenant POS systems?',
      a: 'MallFlow offers direct API connectors and secure webhooks for Apple, Square, Shopify POS, Clover, and local ERPs to sync daily store GMV seamlessly.',
    },
    {
      q: 'Does MallFlow support multi-language and multi-currency operations?',
      a: 'Yes, MallFlow supports instant language switching between English, Kinyarwanda, and French, with automatic currency conversions (USD, RWF, EUR, AED).',
    },
    {
      q: 'Can MallFlow handle lease escalations and variable turnover rent?',
      a: 'Absolutely. MallFlow supports fixed rent, minimum guaranteed rent + % turnover sharing, indexation escalations, and automated late fee charges.',
    },
    {
      q: 'Is my mall data secured and backed up in real time?',
      a: 'All data is encrypted at rest and in transit with SOC2-compliant enterprise infrastructure and instant cloud backup snapshotting.',
    }
  ];

  return (
    <div className="space-y-16 pb-16 text-slate-900 dark:text-slate-100">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white p-8 md:p-14 shadow-2xl border border-slate-800">
        {/* Glow Spheres */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-teal-400 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('landing.badge')}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {t('landing.title')}
            </h1>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {t('landing.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveView('dashboard')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-blue-500/30 flex items-center gap-2 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>{t('landing.getStarted')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveView('events')}
                className="px-6 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm flex items-center gap-2 backdrop-blur-md transition-colors"
              >
                <Play className="w-4 h-4 text-teal-400 fill-teal-400" />
                <span>{t('landing.requestDemo')}</span>
              </button>
            </div>

            {/* Quick Micro Badge */}
            <div className="flex items-center gap-6 pt-4 text-xs text-slate-400 border-t border-slate-800">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-teal-400" />
                <span>No Installation Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-teal-400" />
                <span>240+ Pre-configured Units</span>
              </div>
            </div>

          </div>

          {/* Right Live Dashboard Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-xl space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] font-mono text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-800">
                  LIVE TELEMETRY
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Today's Footfall</span>
                    <div className="text-xl font-bold text-white">41,280 Visitors</div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded border border-emerald-800">
                    +14.8%
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Collected Rent</span>
                    <div className="text-xl font-bold text-teal-300">$1,840,500</div>
                  </div>
                  <span className="text-xs font-bold text-teal-400 bg-teal-950/60 px-2 py-1 rounded border border-teal-800">
                    98.2% Paid
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Central Atrium Event</span>
                    <div className="text-sm font-semibold text-white">VR Gaming Expo 2026</div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-950/60 px-2 py-1 rounded border border-amber-800">
                    Live Now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
            <h3 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-2">{item.value}</h3>
            <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 mt-1 block">{item.change}</span>
          </div>
        ))}
      </section>

      {/* FEATURES GRID */}
      <section className="space-y-8 text-center">
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            {t('landing.features.title')}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Engineered specifically for shopping mall directors, property management groups, and commercial real estate hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{feat.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BRAND PARTNERS */}
      <section className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Trusted by Premium Anchor Tenants Worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 text-slate-600 dark:text-slate-400 font-bold text-lg">
          <span>APPLE STORE</span>
          <span>ZARA</span>
          <span>SEPHORA</span>
          <span>NIKE</span>
          <span>CARREFOUR</span>
          <span>ARTCAFFE</span>
          <span>ROLEX</span>
          <span>IMAX</span>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="space-y-8 text-center">
        <div className="max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl md:text-3xl font-bold">{t('landing.pricing.title')}</h2>
          
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg transition-colors ${billingCycle === 'monthly' ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-slate-100' : 'text-slate-500'}`}
            >
              {t('landing.pricing.monthly')}
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-lg transition-colors ${billingCycle === 'annual' ? 'bg-blue-600 text-white shadow' : 'text-slate-500'}`}
            >
              {t('landing.pricing.annual')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Starter */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-slate-400">Starter Mall</span>
              <div className="text-3xl font-extrabold">
                {billingCycle === 'annual' ? '$239' : '$299'}
                <span className="text-xs font-normal text-slate-400">/month</span>
              </div>
              <p className="text-xs text-slate-500">Perfect for boutique shopping arcades up to 50 shops.</p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Up to 50 Shop Units</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Basic Footfall Sensor Sync</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Monthly Rent Invoicing</li>
              </ul>
            </div>
            <button 
              onClick={() => setActiveView('dashboard')}
              className="w-full py-2.5 rounded-xl border border-blue-600 text-blue-600 dark:text-blue-400 font-semibold text-xs hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors"
            >
              Start Free Trial
            </button>
          </div>

          {/* Pro */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-blue-900/20 to-slate-900 border-2 border-blue-500 shadow-xl relative flex flex-col justify-between space-y-6">
            <span className="absolute -top-3 right-6 bg-blue-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              MOST POPULAR
            </span>
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-blue-400">Professional Mall</span>
              <div className="text-3xl font-extrabold text-white">
                {billingCycle === 'annual' ? '$719' : '$899'}
                <span className="text-xs font-normal text-slate-400">/month</span>
              </div>
              <p className="text-xs text-slate-300">Ideal for major city shopping malls up to 300 shops.</p>
              <ul className="space-y-2 text-xs text-slate-200 pt-2 border-t border-slate-800">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> Up to 300 Shop Units</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> Heatmap & Visitor Analytics</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> Automated Lease & Sales % Sync</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-400" /> Atrium Event Booking Portal</li>
              </ul>
            </div>
            <button 
              onClick={() => setActiveView('dashboard')}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 shadow-lg shadow-blue-500/25 transition-colors"
            >
              Launch Pro Workspace
            </button>
          </div>

          {/* Enterprise */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-slate-400">Enterprise Group</span>
              <div className="text-3xl font-extrabold">
                {billingCycle === 'annual' ? '$1,999' : '$2,499'}
                <span className="text-xs font-normal text-slate-400">/month</span>
              </div>
              <p className="text-xs text-slate-500">For real estate groups managing multiple shopping centers.</p>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Unlimited Malls & Units</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Dedicated Account Engineer</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-teal-500" /> Custom ERP & SAP Integrations</li>
              </ul>
            </div>
            <button 
              onClick={() => setActiveView('dashboard')}
              className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Contact Commercial Sales
            </button>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-3xl mx-auto space-y-6 text-left">
        <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-sm font-semibold text-slate-900 dark:text-slate-100 text-left"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 text-blue-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 text-white text-center space-y-4 shadow-xl">
        <h2 className="text-2xl md:text-3xl font-extrabold">Ready to elevate your mall operations?</h2>
        <p className="text-xs md:text-sm text-blue-100 max-w-xl mx-auto">
          Join leading shopping destinations across East Africa, Europe, and the Middle East powered by MallFlow.
        </p>
        <button
          onClick={() => setActiveView('dashboard')}
          className="px-8 py-3.5 rounded-2xl bg-white text-blue-700 font-bold text-sm shadow-xl hover:bg-blue-50 transition-colors"
        >
          Launch Mall Workspace Now
        </button>
      </section>

    </div>
  );
};
