import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  FileText, 
  Award, 
  Layers, 
  Wrench, 
  Compass, 
  Trees, 
  Droplet, 
  Hammer, 
  Calendar, 
  MapPin, 
  Check, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import TrustRibbon from '../components/TrustRibbon';
import { FLEET, CASE_STUDIES, SERVICES, COMPANY_INFO } from '../data/content';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const serviceIcons = {
    'lot-clearing': Trees,
    'pad-grading': Compass,
    'pond-excavation': Droplet,
    'demolition': Hammer
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* PAGE HEADER / INTRODUCTION */}
      <section className="relative py-20 lg:py-28 bg-stone-900 border-b border-stone-800 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=2000&q=85"
            alt="Bulldozer and Excavator Site Preparation"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-950/80 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-widest mb-4">
            <span>Specialized Earthwork Capabilities</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight max-w-4xl">
            Professional Site Infrastructure Services
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-stone-300 max-w-3xl leading-relaxed">
            Built for developers, residential owners, and general contractors who demand flawless site preparation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/request-bid"
              className="px-7 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-glow-brand transition-all inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Request a Project Bid</span>
            </Link>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="px-6 py-3.5 rounded-md font-bold text-sm bg-stone-800/90 hover:bg-stone-800 border border-stone-700 text-white transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-500" />
              <span>Call Dispatch: {COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* TRUST CREDENTIALS BAR */}
      <TrustRibbon />

      {/* HEAVY EQUIPMENT FLEET SHOWCASE */}
      <section id="fleet" className="py-20 lg:py-28 bg-stone-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
              Modern Machinery Fleet
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mt-3">
              Our Heavy Equipment Fleet Showcase
            </h2>
            <p className="mt-3 text-stone-400 text-base sm:text-lg">
              Operating precision-controlled, high-tonnage machinery configured for North Carolina's sandy loam and heavy Piedmont clay.
            </p>
          </div>

          {/* Fleet Grid with Quick Spec Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {FLEET.map((item, idx) => (
              <div
                key={idx}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-brand-500/40 transition-all shadow-xl group flex flex-col md:flex-row"
              >
                {/* Equipment Image & Category Badge */}
                <div className="relative md:w-5/12 h-64 md:h-auto overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-stone-900/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-brand-500 text-stone-950 font-heading font-bold text-xs uppercase tracking-wider px-3 py-1 rounded shadow">
                    {item.category}
                  </span>
                </div>

                {/* Equipment Details & Quick Specs */}
                <div className="md:w-7/12 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white group-hover:text-brand-400 transition-colors">
                      {item.title}
                    </h3>
                    
                    {/* Exact summary quote from document */}
                    <p className="mt-2 text-stone-300 text-xs sm:text-sm font-medium leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Quick Spec Metrics List */}
                    <div className="mt-4 pt-3 border-t border-stone-800 space-y-2">
                      <span className="text-[11px] uppercase font-bold tracking-wider text-stone-500 block">
                        Quick Spec Metrics &amp; Tooling:
                      </span>
                      <ul className="space-y-1.5 text-xs text-stone-400">
                        {item.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Ideal For Note */}
                  <div className="pt-2 border-t border-stone-800/80 text-xs text-stone-400">
                    <span className="font-bold text-stone-300">Target Applications:</span> {item.idealFor}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES ACCORDION & TECHNICAL SPECIFICATIONS */}
      <section className="py-20 bg-stone-900 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
              Full Scope Solutions
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mt-3">
              Comprehensive Site Infrastructure Services
            </h2>
            <p className="text-stone-400 text-base mt-2">
              Every phase engineered to meet municipal civil drawings and third-party engineering inspection standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => {
              const IconComp = serviceIcons[service.id] || Compass;
              return (
                <div
                  id={service.id}
                  key={service.id}
                  className="bg-stone-950 rounded-2xl border border-stone-800 overflow-hidden p-6 sm:p-8 hover:border-brand-500/50 transition-all shadow-lg flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-500">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-400 bg-stone-900 px-3 py-1 rounded-full border border-stone-800">
                        {service.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading font-bold text-2xl text-white">
                        {service.title}
                      </h3>
                      <p className="text-brand-400 font-semibold text-sm mt-1">
                        {service.shortDesc}
                      </p>
                    </div>

                    <p className="text-stone-300 text-sm leading-relaxed">
                      {service.fullDesc}
                    </p>

                    <div className="pt-2 space-y-2">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-stone-500">
                        Key Deliverables &amp; Tolerances:
                      </h4>
                      <ul className="space-y-1.5 text-xs text-stone-300">
                        {service.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-stone-800/80 flex items-center justify-between">
                    <span className="text-xs text-stone-400">
                      Dispatched with certified operators
                    </span>
                    <Link
                      to="/request-bid"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-400 hover:text-brand-300"
                    >
                      <span>Bid this Scope</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOHNSTON COUNTY PROJECT CASE STUDIES */}
      <section id="case-studies" className="py-20 lg:py-28 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
              Field-Tested Results
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mt-3">
              Johnston County Project Case Studies
            </h2>
            <p className="mt-3 text-stone-400 text-base sm:text-lg">
              Verified earthwork performance across commercial and residential developments in Smithfield, Clayton, and surrounding communities.
            </p>
          </div>

          {/* Case Studies Cards (Directly matching Word Document) */}
          <div className="space-y-12">
            {CASE_STUDIES.map((study, idx) => (
              <div
                key={study.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl hover:border-brand-500/40 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Column: Visual & Badges (5 cols) */}
                  <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-stone-900 via-stone-900/40 to-transparent" />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-stone-950/90 text-xs font-bold text-white border border-stone-800">
                        <MapPin className="w-3.5 h-3.5 text-brand-500" />
                        <span>{study.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-brand-500 text-stone-950 text-xs font-bold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{study.timeline}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Outline & Results (7 cols) */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                        <span>Client: {study.clientType}</span>
                      </div>

                      <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-wide">
                        {study.title}
                      </h3>

                      {/* Exact Project Outline from document */}
                      <div className="mt-5 p-4 rounded-xl bg-stone-950/70 border border-stone-800 space-y-1.5">
                        <span className="text-xs uppercase font-extrabold text-brand-400 tracking-wider block">
                          Project Outline:
                        </span>
                        <p className="text-sm text-stone-200 leading-relaxed">
                          {study.outline}
                        </p>
                      </div>

                      {/* Exact Results from document */}
                      <div className="mt-4 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1.5">
                        <span className="text-xs uppercase font-extrabold text-emerald-400 tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Results:</span>
                        </span>
                        <p className="text-sm text-emerald-100 font-medium leading-relaxed">
                          {study.results}
                        </p>
                      </div>

                      {/* Operational Highlights */}
                      <div className="mt-5 space-y-2">
                        <span className="text-xs uppercase font-bold tracking-wider text-stone-500 block">
                          Execution Milestones:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                          {study.highlights.map((h, hIdx) => (
                            <div key={hIdx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-stone-400">
                        Want similar turnaround on your next bid?
                      </span>
                      <Link
                        to="/request-bid"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow transition-all"
                      >
                        <span>Request Similar Bid</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="py-16 bg-gradient-to-b from-stone-950 to-stone-900 border-t border-stone-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 border border-brand-500/20 px-3.5 py-1.5 rounded-full">
            Commercial &amp; Residential Estimates
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white">
            Ready to Begin Site Preparation in Johnston County?
          </h2>
          <p className="text-stone-300 text-base max-w-2xl mx-auto">
            Upload your grading blueprints, soil reports, or acreage scope for an itemized bid within 24 to 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/request-bid"
              className="w-full sm:w-auto px-8 py-4 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-glow-brand transition-all"
            >
              Go to Bid Request Form
            </Link>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-8 py-4 rounded-md font-bold text-sm bg-stone-800 hover:bg-stone-750 border border-stone-700 text-white transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-500" />
              <span>Call (910) 631-8460</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
