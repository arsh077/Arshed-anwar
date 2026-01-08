import Hero from '@/components/sections/Hero';
import ImpactStats from '@/components/sections/ImpactStats';
import FeaturedPrograms from '@/components/sections/FeaturedPrograms';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <ImpactStats />
      <FeaturedPrograms />

      {/* Featured Dogs Placeholder - Will implement full component later */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
           <h2 className="text-3xl md:text-4xl font-bold mb-12 text-neutral-black">Meet Our Senior Sweethearts</h2>
           <div className="p-12 border-2 border-dashed border-neutral-lighter rounded-xl">
              <p className="text-neutral-medium mb-4">Featured dogs carousel will go here.</p>
              <Link href="/adopt">
                <Button>View All Adoptable Dogs</Button>
              </Link>
           </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="py-20 bg-neutral-bg">
         <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
               <div className="flex-1">
                  {/* Video Placeholder */}
                  <div className="aspect-video bg-neutral-dark rounded-xl flex items-center justify-center">
                     <span className="text-white font-bold">Video Placeholder</span>
                  </div>
               </div>
               <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-neutral-black">About Lionel&apos;s Legacy</h2>
                  <p className="text-lg text-neutral-medium mb-6">
                     Lionel&apos;s Legacy is a 501(c)(3) non-profit senior dog rescue based in San Diego.
                     We are dedicated to saving and rehabilitating senior dogs and finding them loving forever homes.
                  </p>
                  <Link href="/about">
                     <Button variant="secondary">Read Our Story</Button>
                  </Link>
               </div>
            </div>
         </div>
      </section>

      {/* Newsletter Placeholder */}
      <section className="py-20 bg-primary-light">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 text-neutral-black">Stay Updated</h2>
            <p className="text-neutral-dark mb-8">Sign up for our newsletter to get the latest updates on our seniors.</p>
            <div className="max-w-md mx-auto flex gap-4">
               <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-full border border-neutral-lighter focus:outline-none focus:ring-2 focus:ring-primary" />
               <Button>Subscribe</Button>
            </div>
         </div>
      </section>
    </div>
  );
}
