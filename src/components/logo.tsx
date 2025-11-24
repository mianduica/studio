import { Cloud } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-primary", className)}>
      <Cloud className="h-7 w-7" />
      <span className="text-xl font-bold font-headline">Altitude Cloud</span>
    </Link>
  );
}
