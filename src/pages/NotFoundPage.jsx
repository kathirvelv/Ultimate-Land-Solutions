import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, FileText, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-stone-950 px-4 py-20 text-center">
      <div className="max-w-md space-y-6">
        <span className="text-brand-500 font-heading font-extrabold text-7xl sm:text-8xl block">
          404
        </span>
        <h1 className="font-heading font-bold text-3xl text-white">
          Grade Not Found
        </h1>
        <p className="text-stone-400 text-sm leading-relaxed">
          The page or equipment spec you are looking for has been moved or doesn't exist. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-md font-bold text-sm bg-brand-500 hover:bg-brand-400 text-stone-950 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/request-bid"
            className="w-full sm:w-auto px-6 py-3 rounded-md font-bold text-sm bg-stone-900 hover:bg-stone-850 text-white border border-stone-800 flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-brand-400" />
            <span>Request a Bid</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-stone-800/80 text-xs text-stone-500">
          Need immediate assistance? Call <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-brand-400 font-bold hover:underline">{COMPANY_INFO.phone}</a>
        </div>
      </div>
    </div>
  );
}
