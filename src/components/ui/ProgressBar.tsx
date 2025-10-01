import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const progressBarVariants = cva(
  'h-2 w-full overflow-hidden rounded-full bg-gray-200',
  {
    variants: {
      variant: {
        default: 'bg-gray-200',
        primary: 'bg-gray-200',
        success: 'bg-gray-200',
        warning: 'bg-gray-200',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const progressFillVariants = cva(
  'h-full w-full flex-1 transition-all duration-300 ease-in-out',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        primary: 'bg-primary',
        success: 'bg-success',
        warning: 'bg-secondary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface ProgressBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressBarVariants> {
  value?: number; // 0-100
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, variant, value = 0, showLabel = false, label, animated = true, ...props }, ref) => {
    const clampedValue = Math.min(Math.max(value, 0), 100);

    return (
      <div className="space-y-2">
        {(showLabel || label) && (
          <div className="flex justify-between text-sm">
            {label && <span className="text-gray-700">{label}</span>}
            {showLabel && <span className="text-gray-600">{clampedValue}%</span>}
          </div>
        )}
        <div
          ref={ref}
          className={cn(progressBarVariants({ variant }), className)}
          {...props}
        >
          <div
            className={cn(
              progressFillVariants({ variant }),
              animated && 'transition-all duration-300 ease-in-out'
            )}
            style={{ width: `${clampedValue}%` }}
            role="progressbar"
            aria-valuenow={clampedValue}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';

export { ProgressBar, progressBarVariants, progressFillVariants };