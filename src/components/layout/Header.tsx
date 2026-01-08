import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-neutral-lighter h-20">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold text-primary">Lionel&apos;s Legacy</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/adopt" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            Adopt
          </Link>
          <Link href="/foster" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            Foster
          </Link>
          <Link href="/events" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            Events
          </Link>
          <Link href="/programs" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            Programs
          </Link>
          <Link href="/about" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-neutral-dark hover:text-primary font-semibold transition-colors">
            Contact
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
           <Link href="/donate" className="inline-flex items-center justify-center rounded-full font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-primary text-white hover:bg-primary-hover shadow-[0_2px_4px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_12px_rgba(255,107,107,0.3)] active:scale-98 focus:ring-primary px-6 py-2.5 text-sm">
            Donate
          </Link>
        </div>

        {/* Mobile Menu Button - Placeholder */}
        <button className="md:hidden p-2 text-neutral-dark">
          <span className="sr-only">Open menu</span>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
