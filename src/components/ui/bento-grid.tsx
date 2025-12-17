import { cn } from '@/utils/cn'

export function BentoGrid({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-4 mx-auto', className)}>{children}</div>
  )
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  header?: React.ReactNode
  icon?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'row-span-1 rounded-lg max-w-96 group/bento overflow-hidden w-full hover:shadow-xl transition duration-200 shadow-input pb-4 bg-white flex flex-col space-y-4',
        className,
      )}>
      {header}
      <div className="px-4 transition duration-200 group-hover/bento:translate-x-2">
        {icon}
        <div className="font-sans text-lg font-bold text-primary">{title}</div>
        <div className="font-sans text-sm font-normal text-secondary-foreground">{description}</div>
      </div>
    </div>
  )
}
