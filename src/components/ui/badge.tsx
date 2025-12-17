import * as React from 'react'

import { twMerge } from 'tailwind-merge'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const badgeClasses =
    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'

  const dotClasses = 'size-1.5 rounded-full'

  const dotVariantClasses = {
    default: 'bg-primary-foreground',
    secondary: 'bg-secondary-foreground',
    destructive: 'bg-destructive-foreground',
    outline: 'bg-foreground',
    success: 'bg-success',
    warning: 'bg-warning',
  }[variant]

  const badgeVariantClasses = {
    default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
    secondary: 'border-transparent bg-secondary text-primary hover:bg-secondary/80',
    destructive:
      'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
    outline: 'text-foreground',
    success: 'border-transparent bg-success-foreground text-success hover:bg-success-foreground/80',
    warning: 'border-transparent bg-warning-foreground text-warning hover:bg-warning-foreground/80',
  }[variant]

  return (
    <div className={twMerge(badgeClasses, badgeVariantClasses, className)}>
      <div className={twMerge(dotClasses, dotVariantClasses)} />
      <div {...props} />
    </div>
  )
}

export { Badge }
