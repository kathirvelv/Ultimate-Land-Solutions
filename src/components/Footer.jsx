import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ShieldCheck, Mail, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, SERVICE_AREAS, SERVICES } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-300">
      {/* Upper Dispatch Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 border-b border-stone-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 border border-brand-500/20 px-3 py-1 rounded-full">
              Active Jobsite Dispatch
            </span>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-wide">
              Need Machinery on Site in Johnston County?
            </h3>
            <p className="text-stone-400 text-sm max-w-xl">
              From emergency drainage corrections to multi-acre commercial pad grading, contact our Smithfield office for immediate scheduling.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full md:w-auto">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-bold text-base bg-stone-800 hover:bg-stone-750 border border-stone-700 text-white shadow-lg transition-all"
            >
              <Phone className="w-5 h-5 text-brand-500" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <Link
              to="/request-bid"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-bold text-base uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-glow-brand transition-all"
            >
              <span>Submit Project Bid</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Credentials (Spans 2 on LG) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo />
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm mt-3">
              Precision earthmoving, lot clearing, pad grading, retention pond excavation, and structural demolition throughout Smithfield and all surrounding Johnston County communities.
            </p>
            
            <div className="pt-2 space-y-2 text-xs text-stone-400">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{COMPANY_INFO.licensing}</span>
              </div>
              <div className="flex items-center gap-2 text-stone-400">
                <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                <span>{COMPANY_INFO.insuranceNote}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div>
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-4 border-l-2 border-brand-500 pl-2.5">
              Site Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="text-stone-400 hover:text-brand-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services#fleet"
                  className="text-stone-400 hover:text-brand-400 transition-colors font-medium text-brand-400/90"
                >
                  Heavy Equipment Fleet &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation & GC Portal */}
          <div>
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-4 border-l-2 border-brand-500 pl-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-stone-400 hover:text-brand-400 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-stone-400 hover:text-brand-400 transition-colors">
                  Excavation &amp; Grading Services
                </Link>
              </li>
              <li>
                <Link to="/services#case-studies" className="text-stone-400 hover:text-brand-400 transition-colors">
                  Johnston County Case Studies
                </Link>
              </li>
              <li>
                <Link to="/#why-choose-us" className="text-stone-400 hover:text-brand-400 transition-colors">
                  Why General Contractors Choose Us
                </Link>
              </li>
              <li>
                <Link to="/request-bid" className="text-stone-400 hover:text-brand-400 transition-colors font-semibold text-brand-400">
                  Request Project Bid Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Global Footer Elements (Exact Requirements) */}
          <div>
            <h4 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-4 border-l-2 border-brand-500 pl-2.5">
              Office &amp; Dispatch
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-stone-500 block">Office</span>
                  <span className="text-stone-300">{COMPANY_INFO.office}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-stone-500 block">Dispatch / Inquiries</span>
                  <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-white font-bold hover:text-brand-400 transition-colors">
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-stone-500 block">Operating Hours</span>
                  <span className="text-stone-300">{COMPANY_INFO.hours}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-stone-500 block">Licensing</span>
                  <span className="text-stone-300">{COMPANY_INFO.licensing}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Johnston County Service Area Chips */}
        <div className="mt-12 pt-8 border-t border-stone-800/80">
          <p className="text-xs uppercase font-bold tracking-wider text-stone-400 mb-3 text-center sm:text-left">
            Serving Johnston County, NC &amp; Surrounding Regions:
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {SERVICE_AREAS.map((area) => (
              <span
                key={area.name}
                className="text-xs px-2.5 py-1 rounded bg-stone-900 border border-stone-800 text-stone-400 hover:text-brand-300 hover:border-brand-500/40 transition-colors"
              >
                {area.name}, NC ({area.zip})
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Compliance */}
        <div className="mt-8 pt-6 border-t border-stone-800/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Ultimate Land Solutions. All rights reserved. Smithfield Excavation &amp; Demolition.
          </p>
          <div className="flex items-center gap-4 text-stone-400">
            <span>Licensed &amp; Fully Insured</span>
            <span>•</span>
            <Link to="/request-bid" className="hover:text-brand-400 transition-colors">
              Online Tender Bidding
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
