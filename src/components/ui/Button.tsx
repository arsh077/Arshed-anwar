import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-primary text-white hover:bg-primary-hover shadow-[0_2px_4px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_12px_rgba(255,107,107,0.3)] active:scale-98 focus:ring-primary': variant === 'primary',
            'bg-white text-primary border-2 border-primary hover:bg-primary-light focus:ring-primary': variant === 'secondary',
            'bg-transparent text-primary hover:underline p-0 h-auto': variant === 'tertiary',

            'px-4 py-2 text-sm': size === 'sm' && variant !== 'tertiary',
            'px-8 py-3.5 text-base': size === 'md' && variant !== 'tertiary',
            'px-10 py-4 text-lg': size === 'lg' && variant !== 'tertiary',

            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
