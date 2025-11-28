'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function Card({ children, className, hover = true, glow = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -10, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'glass p-6 rounded-2xl text-gray-900 dark:text-white',
        glow && 'glow-box-hover',
        className
      )}
    >
      {children}
    </motion.div>
  )
}


