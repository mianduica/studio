import { PlaceHolderImages } from '@/lib/placeholder-images';

export const windowsVersions = [
  {
    name: 'Windows 11',
    version: '10.0.22000',
    releaseYear: 2021,
    description: 'The latest major version of Windows, featuring a redesigned user interface, improved performance, and new features like Android app support.',
    image: PlaceHolderImages.find(img => img.id === 'windows-11'),
  },
  {
    name: 'Windows 10',
    version: '10.0',
    releaseYear: 2015,
    description: 'A widely adopted version of Windows that introduced features like the Start Menu revival, Cortana assistant, and Microsoft Edge browser.',
    image: PlaceHolderImages.find(img => img.id === 'windows-10'),
  },
  {
    name: 'Windows 8',
    version: '6.3',
    releaseYear: 2012,
    description: 'A version that introduced a new touch-centric user interface with a Start screen, but faced criticism for its departure from the traditional desktop experience.',
    image: PlaceHolderImages.find(img => img.id === 'windows-8'),
  },
  {
    name: 'Windows 7',
    version: '6.1',
    releaseYear: 2009,
    description: 'A popular and well-received version of Windows that improved upon its predecessor, Vista, with better performance and a more refined user interface.',
    image: PlaceHolderImages.find(img => img.id === 'windows-7'),
  },
  {
    name: 'Windows XP',
    version: '5.1',
    releaseYear: 2001,
    description: 'One of the most iconic and long-lasting versions of Windows, known for its stability, ease of use, and the "Luna" visual theme.',
    image: PlaceHolderImages.find(img => img.id === 'windows-xp'),
  },
  {
    name: 'Windows 95',
    version: '4.0',
    releaseYear: 1995,
    description: 'A groundbreaking release that introduced the Start menu, taskbar, and 32-bit computing to the masses, shaping the future of personal computing.',
    image: PlaceHolderImages.find(img => img.id === 'windows-95'),
  },
];
