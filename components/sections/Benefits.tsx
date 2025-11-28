'use client'
import { motion } from 'framer-motion'
import { FadeIn } from '@/components/animations/FadeIn'
import { SlideIn } from '@/components/animations/SlideIn'
import { GradientText } from '@/components/ui/GradientText'
import { 
  Clock, 
  TrendingUp, 
  Shield, 
  Headphones,
  Check,
  Zap,
  Globe,
  Smartphone
} from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Save 10+ Hours Weekly',
    description: 'Automate repetitive tasks like billing, inventory updates, and report generation. Focus on growing your business, not paperwork.',
    stats: '10+ hrs',
    statsLabel: 'saved weekly',
    features: [
      'Automated GST calculations',
      'One-click invoice generation',
      'Auto stock updates',
      'Scheduled reports'
    ],
    image: 'time-saving'
  },
  {
    icon: TrendingUp,
    title: 'Boost Profits by 40%',
    description: 'Make smarter decisions with real-time analytics. Identify top products, optimize pricing, and reduce wastage.',
    stats: '40%',
    statsLabel: 'avg. profit increase',
    features: [
      'Margin analysis',
      'Dead stock alerts',
      'Demand forecasting',
      'Price optimization'
    ],
    image: 'profit-boost'
  },
  {
    icon: Shield,
    title: '100% GST Compliant',
    description: 'Stay worry-free during audits. All your invoices, e-way bills, and returns are automatically compliant with latest GST rules.',
    stats: '100%',
    statsLabel: 'compliance rate',
    features: [
      'Auto GSTR filing',
      'E-way bill generation',
      'TDS/TCS handling',
      'Audit-ready reports'
    ],
    image: 'compliance'
  },
  {
    icon: Headphones,
    title: '24/7 Indian Support',
    description: 'Get help in Hindi, English, or your regional language. Our support team understands Indian business needs.',
    stats: '< 5 min',
    statsLabel: 'response time',
    features: [
      'Hindi & English support',
      'WhatsApp assistance',
      'Video tutorials',
      'On-site training'
    ],
    image: 'support'
  }
]

const quickBenefits = [
  { icon: Zap, text: 'Setup in 15 minutes' },
  { icon: Globe, text: 'Works offline too' },
  { icon: Smartphone, text: 'Mobile app included' },
  { icon: Shield, text: 'Data backup daily' }
]

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D81B60]/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[#D81B60] font-semibold text-sm uppercase tracking-wider">
            Why Choose Distropal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Transform Your <GradientText>Business</GradientText>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join 10,000+ Indian businesses that have revolutionized their operations
          </p>
        </FadeIn>

        {/* Quick Benefits Bar */}
        <FadeIn delay={0.2} className="mb-16">
          <div className="glass rounded-2xl p-4 md:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickBenefits.map((benefit, index) => (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 justify-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D81B60]/20 flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-[#D81B60]" />
                  </div>
                  <span className="text-sm font-medium dark:text-white text-gray-900">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Main Benefits */}
        <div className="space-y-24">
          {benefits.map((benefit, index) => (
            <div 
              key={benefit.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <SlideIn direction={index % 2 === 0 ? 'left' : 'right'}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center mb-6 shadow-lg shadow-[#D81B60]/30"
                  >
                    <benefit.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                    {benefit.description}
                  </p>

                  {/* Stats */}
                  <div className="glass inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6">
                    <span className="text-2xl font-bold gradient-text">{benefit.stats}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{benefit.statsLabel}</span>
                  </div>

                  {/* Features List */}
                  <ul className="grid grid-cols-2 gap-3">
                    {benefit.features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-green-400" />
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </SlideIn>

              {/* Visual */}
              <SlideIn direction={index % 2 === 0 ? 'right' : 'left'}>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#D81B60]/20 to-[#ff6b9d]/20 rounded-2xl blur-2xl" />
                    
                    {/* Card */}
                    <div className="relative glass rounded-2xl p-6 glow-box">
                      <BenefitVisual type={benefit.image} />
                    </div>
                  </motion.div>
                </div>
              </SlideIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Visual Components for each benefit
function BenefitVisual({ type }: { type: string }) {
  switch (type) {
    case 'time-saving':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Automation Status</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Active</span>
          </div>
          {[
            { task: 'Daily Sales Report', time: '9:00 AM', status: 'Sent' },
            { task: 'Stock Alert Check', time: '10:00 AM', status: 'Done' },
            { task: 'GST Filing Reminder', time: '11:00 AM', status: 'Pending' }
          ].map((item, i) => (
            <motion.div
              key={item.task}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.task}</p>
                <p className="text-xs text-gray-600 dark:text-gray-500">{item.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                item.status === 'Sent' ? 'bg-blue-500/20 text-blue-400' :
                item.status === 'Done' ? 'bg-green-500/20 text-green-400' :
                'bg-yellow-500/20 text-yellow-400'
              }`}>
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>
      )
    case 'profit-boost':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Profit Analysis</span>
            <span className="text-xs text-green-400">↑ 40%</span>
          </div>
          <div className="flex items-end gap-2 h-32">
            {[30, 35, 45, 40, 55, 50, 65, 60, 75, 70, 85, 90].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.05 }}
                className="flex-1 bg-gradient-to-t from-[#D81B60] to-[#ff6b9d] rounded-t"
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-2">
              <p className="text-lg font-bold text-green-400">₹4.2L</p>
              <p className="text-xs text-gray-600 dark:text-gray-500">Profit</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-2">
              <p className="text-lg font-bold text-gray-900 dark:text-white">17%</p>
              <p className="text-xs text-gray-600 dark:text-gray-500">Margin</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-2">
              <p className="text-lg font-bold text-blue-400">₹24L</p>
              <p className="text-xs text-gray-600 dark:text-gray-500">Revenue</p>
            </div>
          </div>
        </div>
      )
    case 'compliance':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">GST Compliance</span>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">100%</span>
          </div>
          {[
            { label: 'GSTR-1 Filed', status: true },
            { label: 'GSTR-3B Filed', status: true },
            { label: 'E-Way Bills Generated', status: true },
            { label: 'TDS Deducted', status: true }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3"
            >
              <span className="text-sm text-gray-900 dark:text-white">{item.label}</span>
              <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      )
    case 'support':
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Support Team</p>
              <p className="text-xs text-green-400">● Online 24/7</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="bg-[#D81B60]/20 rounded-lg rounded-bl-none p-3 max-w-[80%]">
              <p className="text-sm text-gray-900 dark:text-white">नमस्ते! How can I help you today?</p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg rounded-br-none p-3 max-w-[80%] ml-auto">
              <p className="text-sm text-gray-900 dark:text-white">I need help with GST filing</p>
            </div>
            <div className="bg-[#D81B60]/20 rounded-lg rounded-bl-none p-3 max-w-[80%]">
              <p className="text-sm text-gray-900 dark:text-white">Sure! Let me guide you through the process... 🙏</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-gray-100 dark:bg-gray-800/50 rounded-lg p-2 text-center text-xs text-gray-900 dark:text-white">📞 Call</div>
            <div className="flex-1 bg-green-500/20 rounded-lg p-2 text-center text-xs text-green-400">💬 WhatsApp</div>
            <div className="flex-1 bg-gray-100 dark:bg-gray-800/50 rounded-lg p-2 text-center text-xs text-gray-900 dark:text-white">📧 Email</div>
          </div>
        </div>
      )
    default:
      return null
  }
}


