import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-neutral-lighter pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary mb-4 block">
              Lionel&apos;s Legacy
            </Link>
            <p className="text-neutral-medium mb-6">
              A foster-based senior dog rescue organization in San Diego, CA.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 bg-neutral-lighter rounded-full"></div>
              <div className="w-8 h-8 bg-neutral-lighter rounded-full"></div>
              <div className="w-8 h-8 bg-neutral-lighter rounded-full"></div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-neutral-black">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/adopt" className="text-neutral-medium hover:text-primary transition-colors">Adopt</Link></li>
              <li><Link href="/foster" className="text-neutral-medium hover:text-primary transition-colors">Foster</Link></li>
              <li><Link href="/donate" className="text-neutral-medium hover:text-primary transition-colors">Donate</Link></li>
              <li><Link href="/events" className="text-neutral-medium hover:text-primary transition-colors">Events</Link></li>
              <li><Link href="/contact" className="text-neutral-medium hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-neutral-black">Programs</h4>
            <ul className="space-y-3">
              <li><Link href="/programs/keeping-pets-home" className="text-neutral-medium hover:text-primary transition-colors">Keeping Pets Home</Link></li>
              <li><Link href="/programs/free-to-chew-dental" className="text-neutral-medium hover:text-primary transition-colors">Free to Chew Dental</Link></li>
              <li><Link href="/programs/paws-it-forward" className="text-neutral-medium hover:text-primary transition-colors">PAWS IT FORWARD</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-neutral-black">Contact</h4>
            <ul className="space-y-3 text-neutral-medium">
              <li>San Diego, CA</li>
              <li><a href="mailto:info@lionelslegacy.org" className="hover:text-primary transition-colors">info@lionelslegacy.org</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-lighter pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-medium">
          <p>&copy; {new Date().getFullYear()} Lionel&apos;s Legacy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
