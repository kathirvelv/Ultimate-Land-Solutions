import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, ShieldCheck, Menu, X, ArrowRight, FileText } from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO } from '../data/content';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clean, crisp desktop navigation links (strictly no wrapping)
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services & Fleet', path: '/services' },
    { name: 'Case Studies', path: '/services#case-studies' },
    { name: 'Why Choose Us', path: '/#why-choose-us' },
  ];

  const isLinkActive = (path) => {
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path.includes('#')) {
      const [pathname, hash] = path.split('#');
      return location.pathname === pathname && location.hash === `#${hash}`;
    }
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Utility Announcement Ribbon */}
      <div className="bg-stone-950 border-b border-stone-800 text-stone-300 text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-center sm:text-left">
          {/* Left: Location & Hours */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5 text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 text-stone-300 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
              <span>Smithfield, NC • Serving Johnston County</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-stone-400 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
              <span>Mon – Sat: 7:00 AM – 6:00 PM</span>
            </span>
          </div>

          {/* Right: Direct Dispatch Phone & Credentials */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-xs whitespace-nowrap">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span className="hidden xs:inline">Licensed &amp; Fully Insured</span>
              <span className="xs:hidden">Insured</span>
            </span>
            <span className="text-stone-700">|</span>
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-bold text-brand-400 hover:text-brand-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
              <span>Dispatch: {COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-200 border-b ${
          scrolled 
            ? 'bg-stone-900/98 backdrop-blur-md border-stone-800 shadow-xl py-2.5' 
            : 'bg-stone-900/95 backdrop-blur-sm border-stone-800/80 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 flex-nowrap h-12">
            
            {/* Brand Logo - Fixed & Rigid (Never Compressed or Truncated) */}
            <div className="flex-shrink-0 flex items-center">
              <Logo />
            </div>

            {/* Desktop Navigation Links - Single Row with Generous Spacing */}
            <div className="hidden xl:flex items-center space-x-1.5 flex-shrink-0">
              {navLinks.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3.5 py-2 text-sm font-semibold rounded-md whitespace-nowrap flex-shrink-0 transition-all duration-150 relative inline-flex items-center justify-center h-10 ${
                      active
                        ? 'text-white bg-stone-800/90 shadow-inner'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-brand-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Intermediate Breakpoint Links (1024px to 1279px) */}
            <div className="hidden lg:flex xl:hidden items-center space-x-1 flex-shrink-0">
              {navLinks.map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap flex-shrink-0 transition-all inline-flex items-center justify-center h-9 ${
                      active
                        ? 'text-white bg-stone-800/90'
                        : 'text-stone-300 hover:text-white hover:bg-stone-800/60'
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Action Controls (Phone & Primary CTA) */}
            <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs xl:text-sm font-bold text-stone-200 hover:text-brand-400 bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 rounded-md whitespace-nowrap flex-shrink-0 transition-colors h-10"
                title="Call our dispatch office"
              >
                <Phone className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                <span className="whitespace-nowrap">{COMPANY_INFO.phone}</span>
              </a>

              <Link
                to="/request-bid"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs xl:text-sm font-bold tracking-wide uppercase text-stone-950 bg-brand-500 hover:bg-brand-400 active:scale-95 shadow-md shadow-brand-500/20 rounded-md whitespace-nowrap flex-shrink-0 transition-all h-10"
              >
                <FileText className="w-4 h-4 text-stone-950 flex-shrink-0" />
                <span className="whitespace-nowrap">Request Bid</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle Button (<1024px) */}
            <div className="flex items-center lg:hidden flex-shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-brand-500" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-800 bg-stone-950/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services & Fleet', path: '/services' },
                { name: 'Case Studies', path: '/services#case-studies' },
                { name: 'Why General Contractors', path: '/#why-choose-us' },
                { name: 'Request Bid', path: '/request-bid' },
              ].map((link) => {
                const active = isLinkActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? 'bg-brand-500/15 text-brand-400 font-bold border-l-4 border-brand-500'
                        : 'text-stone-300 hover:bg-stone-900 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-stone-600" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-stone-800/80 space-y-2.5">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-md font-bold text-sm bg-stone-900 border border-stone-700 text-brand-400 hover:bg-stone-800 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-500" />
                <span>Call Dispatch: {COMPANY_INFO.phone}</span>
              </a>

              <Link
                to="/request-bid"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md font-bold text-sm uppercase tracking-wide bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-lg shadow-brand-500/25 transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Request a Project Bid</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-2 text-center text-xs text-stone-400">
              <p className="flex items-center justify-center gap-1 text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Licensed NC Earthmoving Contractor • Fully Insured</span>
              </p>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
