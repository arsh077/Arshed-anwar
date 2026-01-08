import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Heart, Home, Stethoscope } from 'lucide-react';

const FeaturedPrograms = () => {
  const programs = [
    {
      title: 'Senior Dog Adoption',
      description: 'Give a senior dog a second chance at happiness. Our seniors have so much love left to give.',
      icon: <Heart className="w-8 h-8 text-primary" />,
      link: '/adopt',
      cta: 'Find a Friend'
    },
    {
      title: 'Foster Program',
      description: 'Open your home temporarily to a senior dog in need. We cover all medical and supply costs.',
      icon: <Home className="w-8 h-8 text-primary" />,
      link: '/foster',
      cta: 'Become a Foster'
    },
    {
      title: 'Free to Chew Dental',
      description: 'Providing essential dental care to senior dogs to improve their quality of life and health.',
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      link: '/programs/free-to-chew-dental',
      cta: 'Learn More'
    }
  ];

  return (
    <section className="py-20 bg-neutral-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-black">Our Programs</h2>
          <p className="text-lg text-neutral-medium max-w-2xl mx-auto">
            We do more than just rescue. We provide comprehensive care and support for senior dogs and the community.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="p-8 flex flex-col items-center text-center h-full" hoverEffect>
              <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mb-6">
                {program.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-neutral-black">{program.title}</h3>
              <p className="text-neutral-medium mb-8 flex-grow">
                {program.description}
              </p>
              <Link href={program.link} className="w-full">
                <Button variant="secondary" fullWidth>{program.cta}</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrograms;
