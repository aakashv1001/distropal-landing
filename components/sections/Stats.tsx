'use client'
import { motion } from 'framer-motion'
import { FadeIn } from '@/components/animations/FadeIn'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { Building2, Users, Package, IndianRupee, MapPin, Star } from 'lucide-react'

const stats = [
  {
    icon: Building2,
    value: 10000,
    suffix: '+',
    label: 'Businesses Trust Us',
    description: 'From kirana stores to large distributors',
    color: 'from-[#D81B60] to-[#ff6b9d]'
  },
  {
    icon: Users,
    value: 50000,
    suffix: '+',
    label: 'Active Users',
    description: 'Growing every day across India',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Package,
    value: 2,
    suffix: 'Cr+',
    label: 'Orders Processed',
    description: 'Monthly transactions handled',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: IndianRupee,
    value: 500,
    suffix: 'Cr+',
    label: 'GMV Processed',
    description: 'Business value managed annually',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    icon: MapPin,
    value: 28,
    suffix: '+',
    label: 'States Covered',
    description: 'Pan-India presence',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Star,
    value: 4.8,
    suffix: '/5',
    label: 'Customer Rating',
    description: 'Based on 5000+ reviews',
    color: 'from-yellow-500 to-orange-500',
    decimals: 1
  }
]

export default function Stats() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D81B60]/5 to-transparent" />
      
      {/* Animated Background Elements */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[#D81B60]/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#ff6b9d]/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[#D81B60] font-semibold text-sm uppercase tracking-wider">
            Trusted Across India
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join thousands of Indian businesses who have transformed their operations with Distropal
          </p>
        </FadeIn>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center group cursor-pointer"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                
                <div className="text-3xl md:text-4xl font-bold mb-1 text-gray-900 dark:text-white">
                  <AnimatedCounter 
                    end={stat.value} 
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                  />
                </div>
                
                <p className="text-gray-900 dark:text-white font-semibold text-sm mb-1">{stat.label}</p>
                <p className="text-gray-600 dark:text-gray-500 text-xs">{stat.description}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Trust Badges */}
        <FadeIn delay={0.6} className="mt-16">
          <div className="glass rounded-2xl p-8">
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6 text-sm uppercase tracking-wider">
              Trusted by leading brands across India
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              {['Tata', 'Reliance', 'Hindustan Unilever', 'ITC', 'Dabur', 'Marico'].map((brand) => (
                <motion.div
                  key={brand}
                  whileHover={{ opacity: 1, scale: 1.1 }}
                  className="text-xl md:text-2xl font-bold text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all cursor-pointer"
                >
                  {brand}
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}


