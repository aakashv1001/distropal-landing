import { cn } from '@/lib/utils'

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'gold'
}

export function GradientText({ children, className, variant = 'primary' }: GradientTextProps) {
  return (
    <span className={cn(
      variant === 'primary' ? 'gradient-text' : 'gradient-text-gold',
      className
    )}>
      {children}
    </span>
  )
}


