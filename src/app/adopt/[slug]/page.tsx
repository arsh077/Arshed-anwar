import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Dog } from '@/types/dog';

// Mock Data (in real app, fetch from Contentful)
const MOCK_DOGS: Record<string, Dog> = {
  'ozzey': {
    id: '1',
    name: 'Ozzey',
    slug: 'ozzey',
    age: 10,
    breed: 'Chihuahua Mix',
    weight: 12,
    status: 'Available',
    gender: 'Male',
    size: 'Small',
    dateJoined: '2024-01-01',
    sourceRescue: 'City Shelter',
    story: `
      <p>Ozzey is a sweet 10-year-old Chihuahua mix who loves to cuddle. He came to us from the city shelter where he was surrendered by his previous owners due to a move.</p>
      <p>He is great with other small dogs and ignores cats. He loves short walks and long naps in the sun.</p>
      <p>Ozzey would do best in a quiet home where he can be the center of attention.</p>
    `,
    medicalNeeds: ['Dental cleaning needed (scheduled)', 'Mild arthritis'],
    photos: [],
    featured: true,
    urgent: false,
  },
  // Add other dogs if needed for testing
};

// Params is a promise in Next.js 15+ (Wait, in Next.js 15 params is async)
// But to be safe with types:
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function DogProfilePage({ params }: Props) {
  const { slug } = await params;
  const dog = MOCK_DOGS[slug];

  if (!dog) {
    // In a real app, we would try to fetch here, then 404
    // Since I only have Ozzey mocked:
    if (slug !== 'ozzey') {
       // Just returning a 404 UI or using notFound()
       // notFound() throws an error that Next.js catches
       // For demo purposes, I'll fallback to Ozzey or just 404
       // notFound();
       // To allow browsing the mocked list items which don't exist in the map:
       return (
         <div className="container mx-auto px-4 py-20 text-center">
           <h1 className="text-4xl font-bold mb-4">Dog Not Found</h1>
           <p className="mb-8">We only have "Ozzey" mocked in this detail view demo.</p>
           <Link href="/adopt"><Button>Back to Adopt</Button></Link>
         </div>
       );
    }
  }

  // Safe access if I didn't return above
  const currentDog = dog || MOCK_DOGS['ozzey'];

  return (
    <div className="bg-neutral-bg min-h-screen pb-20">
      <div className="container mx-auto px-4 py-8">
        <Link href="/adopt" className="text-primary hover:underline font-medium mb-6 inline-block">
          &larr; Back to Adoptable Dogs
        </Link>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-4">
              <div className="relative aspect-video w-full bg-neutral-200">
                {currentDog.photos.length > 0 ? (
                    <Image src={currentDog.photos[0]} alt={currentDog.name} fill className="object-cover" />
                ) : (
                    <div className="flex items-center justify-center w-full h-full text-neutral-400">No Image Available</div>
                )}
              </div>
            </div>
            {/* Thumbnails placeholder */}
            <div className="grid grid-cols-4 gap-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="aspect-square bg-white rounded-lg cursor-pointer border border-transparent hover:border-primary"></div>
               ))}
            </div>
          </div>

          {/* Right Column: Info & CTAs */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-lighter sticky top-24">
               <div className="flex justify-between items-start mb-4">
                 <h1 className="text-4xl font-bold text-neutral-black">{currentDog.name}</h1>
                 <Badge variant={currentDog.status === 'Available' ? 'success' : 'default'} className="text-sm px-3 py-1">
                    {currentDog.status}
                 </Badge>
               </div>

               <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="p-3 bg-neutral-bg rounded-lg">
                    <span className="block text-xs text-neutral-medium uppercase tracking-wide">Age</span>
                    <span className="font-bold text-lg">{currentDog.age} years</span>
                 </div>
                 <div className="p-3 bg-neutral-bg rounded-lg">
                    <span className="block text-xs text-neutral-medium uppercase tracking-wide">Breed</span>
                    <span className="font-bold text-lg">{currentDog.breed}</span>
                 </div>
                 <div className="p-3 bg-neutral-bg rounded-lg">
                    <span className="block text-xs text-neutral-medium uppercase tracking-wide">Weight</span>
                    <span className="font-bold text-lg">{currentDog.weight} lbs</span>
                 </div>
                 <div className="p-3 bg-neutral-bg rounded-lg">
                    <span className="block text-xs text-neutral-medium uppercase tracking-wide">Gender</span>
                    <span className="font-bold text-lg">{currentDog.gender}</span>
                 </div>
               </div>

               <div className="space-y-4">
                 <Link href={`/adopt/application?dog=${currentDog.slug}`} className="block">
                   <Button size="lg" fullWidth>Apply to Adopt {currentDog.name}</Button>
                 </Link>
                 <Button variant="secondary" size="lg" fullWidth>Sponsor {currentDog.name}</Button>
               </div>

               <div className="mt-6 text-center">
                 <p className="text-sm text-neutral-medium">
                   Adoption Fee: $250 ($125 for seniors 65+)
                 </p>
               </div>
            </div>
          </div>
        </div>

        {/* Full Width Story Section */}
        <div className="mt-12 lg:grid lg:grid-cols-12 gap-12">
           <div className="lg:col-span-8">
              <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-neutral-lighter mb-8">
                <h2 className="text-2xl font-bold mb-6">About {currentDog.name}</h2>
                <div
                  className="prose prose-red max-w-none text-neutral-dark"
                  dangerouslySetInnerHTML={{ __html: currentDog.story }}
                />
              </section>

              {currentDog.medicalNeeds && currentDog.medicalNeeds.length > 0 && (
                <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-neutral-lighter">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <span className="text-primary">Medical Needs</span>
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-neutral-dark">
                    {currentDog.medicalNeeds.map((need, idx) => (
                      <li key={idx}>{need}</li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 bg-primary-light rounded-lg text-sm text-neutral-dark">
                    Lionel&apos;s Legacy covers all medical costs while in foster care. Adopters will receive full medical records.
                  </div>
                </section>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
