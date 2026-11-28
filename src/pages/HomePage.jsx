import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  FileCheck, 
  Truck, 
  Zap, 
  CheckCircle2, 
  Trees, 
  Compass, 
  Droplet, 
  Hammer, 
  Award, 
  Clock, 
  MapPin, 
  HardHat, 
  FileText,
  Layers,
  ChevronRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import TrustRibbon from '../components/TrustRibbon';
import { COMPANY_INFO, SERVICES, FLEET, CASE_STUDIES, SERVICE_AREAS, GC_BENEFITS } from '../data/content';

export default function HomePage() {
  const serviceIcons = {
    'lot-clearing': Trees,
    'pad-grading': Compass,
    'pond-excavation': Droplet,
    'demolition': Hammer
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-stone-950">
        {/* Background Image with Dark Industrial Gradients */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-bg.svg"
            alt="Ultimate Land Solutions Heavy Equipment Earthwork Landscape"
            className="w-full h-full object-cover object-center opacity-45 transform scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-950/60" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-stone-950/40 to-stone-950" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-center text-center">
          {/* Top Credentials Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900/90 border border-brand-500/30 text-stone-200 text-xs sm:text-sm font-semibold mb-6 shadow-glow-brand/50 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-brand-400 font-bold">Smithfield, NC</span>
            <span className="text-stone-500">•</span>
            <span>Serving All Johnston County &amp; Triangle East</span>
          </div>

          {/* Bold Clean Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight max-w-5xl leading-[1.08] drop-shadow-md">
            High-Value <span className="text-brand-500">Earthwork, Excavation</span> &amp; Demolition Across Johnston County
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-stone-300 max-w-3xl leading-relaxed font-normal">
            From commercial pad grading to residential lot clearing, Ultimate Land Solutions delivers precision earthwork backed by heavy equipment, professional licensing, and verified insurance.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              to="/request-bid"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold uppercase tracking-wider text-stone-950 bg-brand-500 hover:bg-brand-400 active:scale-98 shadow-xl shadow-brand-500/25 rounded-md transition-all duration-200 group"
            >
              <span>Request a Project Bid</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/services#fleet"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-stone-200 hover:text-white bg-stone-900/90 hover:bg-stone-800 border border-stone-700/80 rounded-md transition-all duration-200"
            >
              <Truck className="w-5 h-5 text-brand-500" />
              <span>View Our Fleet</span>
            </Link>
          </div>

          {/* Quick Direct Dispatch Badge */}
          <div className="mt-8 flex items-center justify-center gap-3 text-xs sm:text-sm text-stone-400 bg-stone-900/60 border border-stone-800/80 px-4 py-2 rounded-lg">
            <span>Direct Contractor Dispatch:</span>
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`} 
              className="text-brand-400 font-bold hover:text-brand-300 flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-500" />
              {COMPANY_INFO.phone}
            </a>
            <span className="hidden sm:inline text-stone-600">|</span>
            <span className="hidden sm:inline text-stone-400">NC Licensed &amp; Insured</span>
          </div>
        </div>

        {/* Decorative Earth Angle Bottom Cut */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-stone-900 to-transparent pointer-events-none" />
      </section>

      {/* TRUST & CREDENTIALS RIBBON (Directly below hero fold) */}
      <TrustRibbon />

      {/* OUR SERVICES SUMMARY SECTION */}
      <section className="py-20 lg:py-28 bg-stone-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
                Core Capabilities
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mt-3">
                Our Services Summary
              </h2>
              <p className="mt-3 text-stone-400 text-base sm:text-lg">
                Engineered site preparation, clearing, earthmoving, and demolition tailored for Johnston County soil profiles and contractor tolerances.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-400 hover:text-brand-300 transition-colors group"
            >
              <span>Explore Detailed Specifications</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Services Grid (4 Cards from document) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => {
              const IconComponent = serviceIcons[service.id] || Compass;
              return (
                <div
                  key={service.id}
                  className="group bg-stone-900/80 hover:bg-stone-900 border border-stone-800 hover:border-brand-500/50 rounded-xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div className="flex-1 flex flex-col">
                    {/* Image Header with Badge */}
                    <div className="relative h-48 w-full overflow-hidden bg-stone-950 flex-shrink-0">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-stone-950/85 backdrop-blur-md text-brand-400 border border-brand-500/30 px-2.5 py-1 rounded">
                          {service.badge}
                        </span>
                      </div>
                      <div className="absolute -bottom-4 left-5 p-2.5 rounded-lg bg-stone-950 border border-stone-800 text-brand-500 shadow-md">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 pt-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-xl text-white group-hover:text-brand-400 transition-colors leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-stone-300 text-sm leading-relaxed font-medium">
                          {service.shortDesc}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-1.5 text-xs text-stone-400 border-t border-stone-800/80 pt-3.5">
                        {service.bullets.slice(0, 2).map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="p-6 pt-0 mt-2">
                    <Link
                      to={`/services#${service.id}`}
                      className="w-full py-2.5 px-3 rounded-md text-xs font-bold uppercase tracking-wider text-center block bg-stone-800/90 hover:bg-brand-500 hover:text-stone-950 text-stone-200 transition-all duration-200"
                    >
                      View Scope &amp; Equipment
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY GENERAL CONTRACTORS CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-20 lg:py-28 bg-stone-900 border-y border-stone-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy & Value Proposition (Word Document Core Content) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
                Contractor Procurement &amp; Compliance
              </span>

              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
                Why General Contractors Choose Us
              </h2>

              {/* Exact Copy from User Document */}
              <blockquote className="border-l-4 border-brand-500 pl-4 py-1 text-lg sm:text-xl text-stone-200 font-medium leading-relaxed italic bg-stone-950/40 rounded-r-lg">
                "We understand that commercial procurement checks require speed, compliance, and reliability. Ultimate Land Solutions operates a modern, heavy equipment fleet capable of handling large-scale earthmoving operations while meeting strict contractor criteria."
              </blockquote>

              <p className="text-stone-400 text-base leading-relaxed">
                When you're submitting a commercial RFP or managing a multi-phase subdivision in Johnston County, site preparation delays compound across every subsequent trade. We back your project schedule with dedicated equipment, certified operators, and airtight compliance documentation.
              </p>

              {/* Contractor Procurement Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {GC_BENEFITS.map((benefit, bIdx) => (
                  <div
                    key={bIdx}
                    className="p-4 rounded-lg bg-stone-950/70 border border-stone-800 hover:border-brand-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="p-1.5 rounded bg-brand-500/10 text-brand-400">
                        <CheckCircle2 className="w-4 h-4 text-brand-500" />
                      </div>
                      <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                        {benefit.title}
                      </h4>
                    </div>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/request-bid"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider text-stone-950 bg-brand-500 hover:bg-brand-400 shadow-glow-brand transition-all"
                >
                  <span>Submit Vendor RFP / Bid</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-bold text-sm text-stone-200 bg-stone-800 hover:bg-stone-750 border border-stone-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-500" />
                  <span>Call Bidding Office: {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Key Equipment & Project Metrics Card */}
            <div className="lg:col-span-5">
              <div className="bg-stone-950 rounded-2xl border border-stone-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-bl-full pointer-events-none" />

                <div className="flex items-center justify-between pb-6 border-b border-stone-800">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-white">
                      Jobsite Verified Stats
                    </h3>
                    <p className="text-xs text-stone-400">
                      Johnston County Earthmoving Benchmarks
                    </p>
                  </div>
                  <Award className="w-8 h-8 text-brand-500" />
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 py-6">
                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800">
                    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-500">
                      100%
                    </span>
                    <span className="block text-xs uppercase font-bold text-stone-300 mt-1">
                      1st-Run Compaction Pass
                    </span>
                    <span className="block text-[11px] text-stone-500 mt-0.5">
                      Standard &amp; Modified Proctor
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800">
                    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                      500+
                    </span>
                    <span className="block text-xs uppercase font-bold text-stone-300 mt-1">
                      Acres Cleared &amp; Prepped
                    </span>
                    <span className="block text-[11px] text-stone-500 mt-0.5">
                      Subdivisions &amp; Commercial
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800">
                    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                      4 Fleet
                    </span>
                    <span className="block text-xs uppercase font-bold text-stone-300 mt-1">
                      Heavy Machinery Classes
                    </span>
                    <span className="block text-[11px] text-stone-500 mt-0.5">
                      Excavators, Dozers, CTLs, Dumps
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800">
                    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-400">
                      24-48h
                    </span>
                    <span className="block text-xs uppercase font-bold text-stone-300 mt-1">
                      Estimate Turnaround
                    </span>
                    <span className="block text-[11px] text-stone-500 mt-0.5">
                      Rapid plan review
                    </span>
                  </div>
                </div>

                {/* Compliance Checklist box */}
                <div className="p-4 rounded-xl bg-stone-900/90 border border-brand-500/30 text-xs space-y-2">
                  <div className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5 text-brand-400">
                    <ShieldCheck className="w-4 h-4 text-brand-500" />
                    <span>Contractor Onboarding Package Ready</span>
                  </div>
                  <p className="text-stone-400 leading-relaxed">
                    Need our W-9, NC Contractor License copy, and Certificate of Insurance naming your company? We email the full vendor package within hours.
                  </p>
                  <Link
                    to="/request-bid"
                    className="inline-block text-brand-400 font-bold hover:underline pt-1"
                  >
                    Request Contractor Packet Online &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EQUIPMENT FLEET TEASER & CASE STUDY PREVIEW */}
      <section className="py-20 lg:py-28 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
              Heavy Iron on Demand
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mt-3">
              Modern Equipment for Serious Earthmoving
            </h2>
            <p className="mt-3 text-stone-400 text-base sm:text-lg">
              We own and maintain top-tier machinery designed for precision grading, maximum breakout force, and efficient debris export.
            </p>
          </div>

          {/* 4 Fleet Categories Preview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLEET.map((item, idx) => (
              <div
                key={idx}
                className="bg-stone-900/70 border border-stone-800 rounded-xl overflow-hidden hover:border-brand-500/40 transition-all group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs font-bold text-white bg-stone-950/90 border border-stone-800 px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-stone-300 font-medium leading-relaxed">
                    {item.summary}
                  </p>
                  <Link
                    to="/services#fleet"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-400 hover:text-brand-300"
                  >
                    <span>Inspect Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Case Study Banner */}
          <div className="mt-14 bg-gradient-to-r from-stone-900 to-stone-850 rounded-2xl border border-stone-800 p-8 sm:p-10 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Featured Case Study: Smithfield, NC</span>
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                  Commercial Building Pad Prep — 4 Acres Cleared in 8 Days
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed">
                  Cleared dense timberland, brought the building pad to structural grade, excavated a half-acre retention pond, and passed civil compaction testing on the first run.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
                <Link
                  to="/services#case-studies"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-md font-bold text-sm bg-stone-800 hover:bg-stone-750 border border-stone-700 text-white text-center transition-colors"
                >
                  View Full Case Studies
                </Link>
                <Link
                  to="/request-bid"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 text-center shadow-glow-brand transition-all"
                >
                  Bid Your Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOHNSTON COUNTY LOCAL SERVICE AREAS */}
      <section className="py-16 bg-stone-900 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                Serving Johnston County &amp; Greater Triangle East
              </h3>
              <p className="text-stone-400 text-sm mt-1">
                Prompt dispatch, local soil knowledge, and reliable transport to your jobsite.
              </p>
            </div>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-400 hover:text-brand-300"
            >
              <Phone className="w-4 h-4 text-brand-500" />
              <span>Direct Dispatch: {COMPANY_INFO.phone}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {SERVICE_AREAS.slice(0, 10).map((area) => (
              <div
                key={area.name}
                className="p-3.5 rounded-lg bg-stone-950 border border-stone-800/80 hover:border-brand-500/40 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-white font-bold text-sm">
                  <MapPin className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                  <span>{area.name}, NC</span>
                </div>
                <span className="text-[11px] text-stone-400 block mt-1">
                  ZIP {area.zip}
                </span>
                <span className="text-[10px] text-brand-400/90 font-medium block mt-0.5">
                  {area.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
