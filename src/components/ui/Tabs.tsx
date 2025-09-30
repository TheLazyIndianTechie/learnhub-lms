import React, { createContext, useContext, useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const tabsVariants = cva('flex space-x-1', {
  variants: {
    variant: {
      default: 'border-b border-gray-200',
      pills: 'bg-gray-100 p-1 rounded-lg',
      underline: 'border-b border-gray-200',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

const tabVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 data-[state=active]:text-primary data-[state=active]:border-primary',
        pills: 'rounded-md text-gray-500 hover:text-gray-700 hover:bg-white data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm',
        underline: 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 data-[state=active]:text-primary data-[state=active]:border-primary',
      },
      size: {
        sm: 'px-2 py-1.5 text-xs',
        md: 'px-3 py-2 text-sm',
        lg: 'px-4 py-2.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

const tabContentVariants = cva('mt-4', {
  variants: {
    variant: {
      default: '',
      pills: '',
      underline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
  variant: VariantProps<typeof tabsVariants>['variant'];
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider');
  }
  return context;
};

export interface TabsProps extends VariantProps<typeof tabsVariants> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value: controlledValue,
  onValueChange,
  variant,
  size,
  children,
  className,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '');

  const value = controlledValue ?? internalValue;
  const handleValueChange = (newValue: string) => {
    if (!controlledValue) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
  };

  return (
    <TabsContext.Provider value={{ value, onValueChange: handleValueChange, variant }}>
      <div className={cn(tabsVariants({ variant, size }), className)}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}

const TabsList: React.FC<TabsListProps> = ({ className, children, ...props }) => {
  const { variant } = useTabs();
  return (
    <div className={cn(tabsVariants({ variant }), className)} {...props}>
      {children}
    </div>
  );
};

export interface TabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

const Tab: React.FC<TabProps> = ({ value, className, children, ...props }) => {
  const { value: selectedValue, onValueChange, variant } = useTabs();
  const isActive = selectedValue === value;

  return (
    <button
      className={cn(tabVariants({ variant }), className)}
      data-state={isActive ? 'active' : 'inactive'}
      onClick={() => onValueChange(value)}
      {...props}
    >
      {children}
    </button>
  );
};

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const TabsContent: React.FC<TabsContentProps> = ({ value, className, children, ...props }) => {
  const { value: selectedValue, variant } = useTabs();

  if (selectedValue !== value) return null;

  return (
    <div className={cn(tabContentVariants({ variant }), className)} {...props}>
      {children}
    </div>
  );
};

export { Tabs, TabsList, Tab, TabsContent, tabsVariants, tabVariants };