'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  href?: string
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className, 
  onClick,
  href 
}: ButtonProps) {
  const baseStyles = 'font-semibold transition-all duration-300 rounded-full inline-flex items-center justify-center gap-2'
  
  const variants = {
    primary: 'bg-gradient-to-r from-[#D81B60] to-[#c71a4f] text-white hover:shadow-lg hover:shadow-[#D81B60]/50',
    secondary: 'glass dark:text-white text-gray-900 hover:bg-white/20 dark:hover:bg-white/20',
    outline: 'border-2 border-[#D81B60] text-[#D81B60] hover:bg-[#D81B60] hover:text-white'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const Component = href ? motion.a : motion.button

  return (
    <Component
      href={href}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}


