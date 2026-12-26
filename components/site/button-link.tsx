import { cn } from '@/lib/utils'

type ButtonLinkProps = React.ComponentProps<'a'> & {
  variant?: 'primary' | 'secondary'
}

export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'group/button inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap',
        'transition-[transform,background-color,border-color,color,box-shadow] duration-300 hover:brightness-110',
        'motion-reduce:transition-colors',
        variant === 'primary'
          ? 'bg-teal text-primary-foreground shadow-[0_10px_30px_-14px_rgb(46_230_184/0.7)] hover:bg-teal-soft hover:shadow-[0_16px_36px_-14px_rgb(46_230_184/0.8)]'
          : 'border border-border bg-card text-foreground hover:border-teal/50 hover:bg-accent hover:text-teal',
        className,
      )}
      {...props}
    />
  )
}
