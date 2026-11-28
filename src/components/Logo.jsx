import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ variant = 'default', className = '' }) {
  if (variant === 'mark-only') {
    return (
      <div className={`flex items-center justify-center flex-shrink-0 ${className}`}>
        <svg viewBox="0 0 100 100" className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md" fill="none">
          <polygon points="50,2 96,26 96,74 50,98 4,74 4,26" fill="#1C1917" stroke="#F59E0B" strokeWidth="4"/>
          <path d="M26 66 L74 66 L66 74 L22 74 Z" fill="#F59E0B"/>
          <path d="M28 60 L45 34 L56 34 L62 42 L74 42 L78 50 L38 60 Z" fill="#FBBF24"/>
          <circle cx="36" cy="60" r="4.5" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5"/>
          <circle cx="62" cy="42" r="3.5" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5"/>
          <path d="M74 42 L84 28 L89 33 L80 47 Z" fill="#F59E0B"/>
          <polygon points="84,28 88,24 90,30" fill="#D97706"/>
          <polygon points="87,32 91,28 93,34" fill="#D97706"/>
          <line x1="16" y1="82" x2="84" y2="82" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round"/>
        </svg>
      </div>
    );
  }

  return (
    <Link to="/" className={`group flex items-center gap-2.5 flex-shrink-0 transition-opacity hover:opacity-95 ${className}`}>
      {/* Hexagonal Excavator Emblem */}
      <div className="relative flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md group-hover:scale-105 transition-transform duration-200" fill="none">
          <polygon points="50,2 96,26 96,74 50,98 4,74 4,26" fill="#1C1917" stroke="#F59E0B" strokeWidth="4"/>
          <path d="M26 66 L74 66 L66 74 L22 74 Z" fill="#F59E0B"/>
          <path d="M28 60 L45 34 L56 34 L62 42 L74 42 L78 50 L38 60 Z" fill="#FBBF24"/>
          <circle cx="36" cy="60" r="4.5" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5"/>
          <circle cx="62" cy="42" r="3.5" fill="#1C1917" stroke="#F59E0B" strokeWidth="2.5"/>
          <path d="M74 42 L84 28 L89 33 L80 47 Z" fill="#F59E0B"/>
          <polygon points="84,28 88,24 90,30" fill="#D97706"/>
          <polygon points="87,32 91,28 93,34" fill="#D97706"/>
          <line x1="16" y1="82" x2="84" y2="82" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round"/>
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
        </span>
      </div>

      {/* Typography - Never truncate */}
      <div className="flex flex-col whitespace-nowrap flex-shrink-0">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-heading font-bold text-base sm:text-lg lg:text-xl tracking-wide text-white">
            ULTIMATE
          </span>
          <span className="font-heading font-bold text-base sm:text-lg lg:text-xl tracking-wide text-brand-500">
            LAND SOLUTIONS
          </span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-[8.5px] sm:text-[9.5px] lg:text-[10px] font-bold tracking-wider uppercase text-stone-300">
            Smithfield Excavation &amp; Demolition
          </span>
        </div>
      </div>
    </Link>
  );
}
