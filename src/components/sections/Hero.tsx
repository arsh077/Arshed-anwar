import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fff5f5] to-white py-12 md:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 animate-fade-in-up">
               <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
               <span className="text-sm font-semibold text-neutral-dark">Red Cross Hero Award Winner</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-black leading-tight mb-6">
              Love Has No Age Limit. <br className="hidden lg:block"/>
              <span className="text-primary">Adopt a Senior.</span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-medium mb-8 max-w-2xl mx-auto lg:mx-0">
              Lionel&apos;s Legacy is a dedicated senior dog rescue giving older dogs a second chance at a loving home in San Diego.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="/adopt">
                <Button size="lg">Meet Our Seniors</Button>
              </Link>
              <Link href="/donate">
                <Button variant="secondary" size="lg">Make a Donation</Button>
              </Link>
            </div>
          </div>

          {/* Visuals - Dog Preview Cards */}
          <div className="flex-1 relative w-full max-w-md lg:max-w-xl">
             {/* Decorative blob or shape could go here */}
             <div className="relative z-10 grid grid-cols-2 gap-4">
                {/* Mock Dog Cards for Hero */}
                <div className="col-span-2 transform translate-y-4">
                  <Card className="p-3 flex items-center gap-4 bg-white/90 backdrop-blur shadow-lg">
                    <div className="w-16 h-16 bg-neutral-200 rounded-full overflow-hidden relative">
                       {/* Placeholder for Ozzey */}
                    </div>
                    <div>
                       <h4 className="font-bold text-neutral-black">Ozzey</h4>
                       <p className="text-sm text-neutral-medium">10 years • Chihuahua Mix</p>
                    </div>
                  </Card>
                </div>

                <div className="transform -translate-y-2">
                   <Card className="p-3 flex flex-col items-center text-center gap-2 bg-white/90 backdrop-blur shadow-lg">
                     <div className="w-full aspect-square bg-neutral-200 rounded-lg overflow-hidden relative">
                       {/* Placeholder */}
                     </div>
                     <div>
                        <h4 className="font-bold text-neutral-black">Reba</h4>
                        <p className="text-xs text-neutral-medium">12 yrs • Terrier</p>
                     </div>
                   </Card>
                </div>

                <div className="transform translate-y-8">
                   <Card className="p-3 flex flex-col items-center text-center gap-2 bg-white/90 backdrop-blur shadow-lg">
                     <div className="w-full aspect-square bg-neutral-200 rounded-lg overflow-hidden relative">
                       {/* Placeholder */}
                     </div>
                     <div>
                        <h4 className="font-bold text-neutral-black">Cookie</h4>
                        <p className="text-xs text-neutral-medium">14 yrs • Poodle</p>
                     </div>
                   </Card>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
