'use client'
import { motion } from 'framer-motion'
import { FadeIn } from '@/components/animations/FadeIn'
import { Card } from '@/components/ui/Card'
import { GradientText } from '@/components/ui/GradientText'
import { 
  Receipt, 
  Warehouse, 
  Users, 
  BarChart3, 
  Truck, 
  Shield,
  IndianRupee,
  FileText
} from 'lucide-react'

const features = [
  {
    icon: Receipt,
    title: 'GST Compliant Billing',
    description: 'Auto-generate GST invoices, e-way bills, and file returns directly. Fully compliant with Indian tax regulations.',
    color: 'from-[#D81B60] to-[#ff6b9d]'
  },
  {
    icon: Warehouse,
    title: 'Multi-Location Inventory',
    description: 'Manage godowns across multiple cities. Real-time stock tracking with automatic reorder alerts.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Users,
    title: 'Distributor Management',
    description: 'Handle dealer networks, credit limits, and area-wise distribution with ease.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    description: 'Powerful MIS reports, sales trends, and profit analysis dashboards in Hindi & English.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Truck,
    title: 'Logistics & Delivery',
    description: 'Track shipments, manage transporters, and optimize delivery routes across India.',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Your data is protected with enterprise-level encryption and hosted on Indian servers.',
    color: 'from-red-500 to-rose-500'
  },
  {
    icon: IndianRupee,
    title: 'Payment Integration',
    description: 'Accept UPI, NEFT, RTGS, and integrate with all major Indian payment gateways.',
    color: 'from-teal-500 to-cyan-500'
  },
  {
    icon: FileText,
    title: 'Tally Integration',
    description: 'Seamless sync with Tally ERP. Export data in formats compatible with your CA.',
    color: 'from-indigo-500 to-violet-500'
  }
]

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D81B60]/50 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[#D81B60] font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Everything Your Business <GradientText>Needs</GradientText>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Built specifically for Indian businesses with GST compliance, multi-language support, 
            and integrations that matter.
          </p>
        </FadeIn>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.1}>
              <Card className="h-full group cursor-pointer">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-[#D81B60] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.8} className="text-center mt-16">
          <p className="text-gray-600 dark:text-gray-400 mb-4">And many more features designed for Indian businesses</p>
          <motion.a
            href="#demo"
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 text-[#D81B60] font-semibold hover:underline"
          >
            See all features
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        </FadeIn>
      </div>
    </section>
  )
}


