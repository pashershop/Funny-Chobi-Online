import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type ActionButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ActionButtonSize = 'xs' | 'sm' | 'md';

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  primary:
    'border border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800 active:bg-neutral-900',
  secondary:
    'border border-neutral-200 bg-white text-neutral-900 hover:border-neutral-300 hover:bg-neutral-50 active:bg-neutral-100',
  ghost:
    'border border-transparent bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 active:bg-neutral-200/70',
  danger:
    'border border-red-200 bg-white text-red-700 hover:border-red-300 hover:bg-red-50 active:bg-red-100',
};

const SIZE_CLASSES: Record<ActionButtonSize, string> = {
  xs: 'h-8 px-2.5 text-xs gap-1.5 rounded-md',
  sm: 'h-9 px-3 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-xs sm:text-sm gap-2 rounded-lg',
};

export function actionButtonClasses({
  variant = 'secondary',
  size = 'sm',
  fullWidth = false,
  className,
}: {
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return cn(
    'inline-flex items-center justify-center font-medium leading-none whitespace-nowrap shrink-0 select-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className
  );
}

export interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ActionButtonVariant;
  size?: ActionButtonSize;
  fullWidth?: boolean;
}

export default function ActionButton({
  variant = 'secondary',
  size = 'sm',
  fullWidth = false,
  className,
  type = 'button',
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={actionButtonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
