'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface SlideInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  direction?: 'left' | 'right'
  className?: string
}

export function SlideIn({ 
  children, 
  delay = 0, 
  duration = 0.6,
  direction = 'left',
  className 
}: SlideInProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: direction === 'left' ? -100 : 100 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}


