import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

// Mock Data for now
import { Dog } from '@/types/dog';
import DogCard from '@/components/dogs/DogCard';

// This would normally come from Contentful
const MOCK_DOGS: Dog[] = [
  {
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
    story: 'Ozzey is a sweet boy...',
    photos: ['https://images.ctfassets.net/placeholder/ozzey.jpg'], // Using a fake url that next/image might complain about if not configured, but I set up domains.
    // For local dev without real images, I'll rely on the fallback or use a placeholder service if I wasn't offline.
    // Since I can't fetch external images easily without checking connection, I'll use a placeholder color in DogCard or assume these won't render but won't crash.
    featured: true,
    urgent: false,
  },
  {
    id: '2',
    name: 'Reba',
    slug: 'reba',
    age: 12,
    breed: 'Terrier Mix',
    weight: 18,
    status: 'Medical Foster',
    gender: 'Female',
    size: 'Small',
    dateJoined: '2024-02-15',
    story: 'Reba needs some dental work...',
    photos: [],
    featured: true,
    urgent: true,
  },
  {
    id: '3',
    name: 'Cookie',
    slug: 'cookie',
    age: 14,
    breed: 'Poodle',
    weight: 8,
    status: 'Hospice',
    gender: 'Female',
    size: 'Small',
    dateJoined: '2024-03-10',
    story: 'Cookie is looking for a quiet home...',
    photos: [],
    featured: true,
    urgent: false,
  },
  {
    id: '4',
    name: 'Buster',
    slug: 'buster',
    age: 8,
    breed: 'Labrador Mix',
    weight: 65,
    status: 'Available',
    gender: 'Male',
    size: 'Large',
    dateJoined: '2024-01-20',
    story: 'Buster is full of life!',
    photos: [],
    featured: false,
    urgent: false,
  },
];

export default function AdoptPage() {
  return (
    <div className="bg-neutral-bg min-h-screen pb-20">
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-lighter py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4 text-neutral-black">Adopt a Senior Dog</h1>
          <p className="text-lg text-neutral-medium max-w-2xl mx-auto">
            These senior sweethearts are looking for their forever homes.
            Adopting a senior dog is a rewarding experience filled with love and gratitude.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white p-6 rounded-xl border border-neutral-lighter sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button className="text-sm text-primary hover:underline">Reset</button>
            </div>

            {/* Filter Groups */}
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-neutral-500">Status</h4>
                <div className="space-y-2">
                  {['Available', 'Medical Foster', 'Hospice', 'Forever Foster'].map((status) => (
                    <label key={status} className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                      <span className="text-neutral-dark">{status}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-neutral-500">Size</h4>
                <div className="space-y-2">
                  {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
                    <label key={size} className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                      <span className="text-neutral-dark">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-neutral-500">Age</h4>
                 {/* Range slider placeholder */}
                 <div className="text-sm text-neutral-medium">Age filter placeholder</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Sorting */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-neutral-medium">{MOCK_DOGS.length} dogs found</p>
            <select className="bg-white border border-neutral-lighter rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary">
              <option>Recently Added</option>
              <option>Age: Youngest First</option>
              <option>Age: Oldest First</option>
              <option>Name: A-Z</option>
            </select>
          </div>

          {/* Dog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_DOGS.map((dog) => (
              <DogCard key={dog.id} dog={dog} />
            ))}
          </div>

          {/* Empty State if no dogs found */}
          {MOCK_DOGS.length === 0 && (
             <div className="text-center py-20">
                <p className="text-xl text-neutral-medium">No dogs found matching your criteria.</p>
                <Button variant="tertiary" className="mt-4">Clear all filters</Button>
             </div>
          )}

          {/* CTA */}
          <div className="mt-16 bg-white p-8 rounded-2xl border border-neutral-lighter text-center">
             <h3 className="text-2xl font-bold mb-4">Not ready to adopt?</h3>
             <p className="text-neutral-medium mb-6">Fostering is a great way to help without a lifetime commitment.</p>
             <Link href="/foster">
               <Button variant="secondary">Learn About Fostering</Button>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
