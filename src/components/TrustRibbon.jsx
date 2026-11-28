import React from 'react';
import { ShieldCheck, FileCheck, Truck, Zap, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export default function TrustRibbon({ className = '' }) {
  return (
    <div className={`w-full bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 border-y border-stone-800 shadow-xl ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-center">
          {/* Credential 1 */}
          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 hover:border-brand-500/40 transition-colors">
            <div className="p-2.5 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-400 flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-brand-500" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white flex items-center gap-1.5">
                Fully Licensed NC Contractor
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Compliant with NC earthwork &amp; site preparation licensing standards.
              </p>
            </div>
          </div>

          {/* Credential 2 */}
          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 hover:border-brand-500/40 transition-colors">
            <div className="p-2.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex-shrink-0">
              <FileCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white flex items-center gap-1.5">
                General Liability &amp; Insured
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Full coverage on all commercial equipment and active jobsite operations.
              </p>
            </div>
          </div>

          {/* Credential 3 */}
          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 hover:border-brand-500/40 transition-colors">
            <div className="p-2.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 flex-shrink-0">
              <Truck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white flex items-center gap-1.5">
                Commercial &amp; Residential
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                Scalable machinery fleet for multi-acre developments down to single pads.
              </p>
            </div>
          </div>

          {/* Credential 4 */}
          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 hover:border-brand-500/40 transition-colors">
            <div className="p-2.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 flex-shrink-0">
              <Zap className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white flex items-center gap-1.5">
                Rapid GC Procurement
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                24-48 hr bid turnaround with ready W-9 and customized COI documentation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
