import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'info' | 'default' | 'danger';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold',
          {
            'bg-neutral-bg text-neutral-medium': variant === 'default',
            'bg-[#e8f5e9] text-[#2e7d32]': variant === 'success',
            'bg-[#fff3e0] text-[#f57c00]': variant === 'warning',
            'bg-[#e3f2fd] text-[#1976d2]': variant === 'info',
            'bg-[#fce4ec] text-[#c2185b]': variant === 'danger', // Using for Hospice/Urgent
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
