import React from 'react';
import { ShieldCheck, FileCheck, Truck, Zap } from 'lucide-react';

export default function TrustRibbon({ className = '' }) {
  const credentials = [
    {
      title: "Fully Licensed NC Contractor",
      desc: "Compliant with NC earthwork & site preparation licensing standards.",
      icon: ShieldCheck,
      color: "text-brand-500",
      bg: "bg-brand-500/10 border-brand-500/20"
    },
    {
      title: "General Liability & Insured",
      desc: "Full coverage on all commercial equipment and active jobsite operations.",
      icon: FileCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Commercial & Residential",
      desc: "Scalable machinery fleet for multi-acre developments down to single pads.",
      icon: Truck,
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Rapid GC Procurement",
      desc: "24-48 hr bid turnaround with ready W-9 and customized COI documentation.",
      icon: Zap,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20"
    }
  ];

  return (
    <div className={`w-full bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 border-y border-stone-800 shadow-xl ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {credentials.map((cred, i) => {
            const Icon = cred.icon;
            return (
              <div 
                key={i} 
                className="flex items-start gap-3.5 p-3.5 rounded-lg bg-stone-900/80 border border-stone-800/90 hover:border-brand-500/40 transition-colors h-full"
              >
                <div className={`p-2.5 rounded-md border ${cred.bg} ${cred.color} flex-shrink-0 mt-0.5`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                    {cred.title}
                  </h4>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
