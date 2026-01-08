import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white border border-neutral-lighter rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-300',
          hoverEffect && 'hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:-translate-y-1',
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';
