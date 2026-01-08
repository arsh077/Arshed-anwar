import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dog } from '@/types/dog';

interface DogCardProps {
  dog: Dog;
}

const DogCard: React.FC<DogCardProps> = ({ dog }) => {
  return (
    <Link href={`/adopt/${dog.slug}`} className="block h-full">
      <Card className="h-full flex flex-col" hoverEffect>
        <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
           {dog.photos && dog.photos.length > 0 ? (
             <Image
               src={dog.photos[0]}
               alt={dog.name}
               fill
               className="object-cover transition-transform duration-500 hover:scale-105"
               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
             />
           ) : (
             <div className="w-full h-full flex items-center justify-center text-neutral-400">
               No Photo
             </div>
           )}

           <div className="absolute top-3 left-3 flex flex-col gap-2">
             <Badge variant={
               dog.status === 'Available' ? 'success' :
               dog.status === 'Medical Foster' ? 'warning' :
               dog.status === 'Hospice' ? 'danger' :
               'info'
             }>
               {dog.status}
             </Badge>
             {dog.urgent && (
               <Badge variant="danger">URGENT</Badge>
             )}
           </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-neutral-black">{dog.name}</h3>
            <span className="text-sm font-medium text-neutral-medium bg-neutral-bg px-2 py-1 rounded-md">
              {dog.age} yrs
            </span>
          </div>

          <p className="text-neutral-medium text-sm mb-4">
            {dog.breed} • {dog.gender} • {dog.weight} lbs
          </p>

          <div className="mt-auto">
             <span className="text-primary font-bold text-sm hover:underline">
               Meet {dog.name} &rarr;
             </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default DogCard;
