export type DogStatus = 'Available' | 'Medical Foster' | 'Hospice' | 'Forever Foster' | 'Adopted';

export interface Dog {
  id: string;
  name: string;
  slug: string;
  age: number;
  breed: string;
  weight: number;
  status: DogStatus;
  sourceRescue?: string;
  dateJoined: string;
  story: string; // rich text or html string
  medicalNeeds?: string[];
  photos: string[]; // URLs
  featured: boolean;
  urgent: boolean;
  specialTags?: string[];
  gender: 'Male' | 'Female';
  size: 'Small' | 'Medium' | 'Large' | 'X-Large';
}
