'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { GradientText } from '@/components/ui/GradientText'
import { ArrowRight, Play, Sparkles, Building2, Users, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#D81B60]/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ff6b9d]/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D81B60]/10 rounded-full blur-[150px]" />
      
      {/* Floating Elements */}
      <motion.div 
        className="absolute top-32 right-20 glass p-4 rounded-xl hidden lg:flex items-center gap-3"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold">10,000+</p>
          <p className="text-xs text-gray-400">Indian Businesses</p>
        </div>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-40 left-20 glass p-4 rounded-xl hidden lg:flex items-center gap-3"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FFD700] to-[#FFA500] flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold">40% Growth</p>
          <p className="text-xs text-gray-400">Avg. Efficiency Boost</p>
        </div>
      </motion.div>

      <motion.div 
        className="absolute top-1/2 right-32 glass p-4 rounded-xl hidden xl:flex items-center gap-3"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
          <Users className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold">50,000+</p>
          <p className="text-xs text-gray-400">Active Users</p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#D81B60]" />
          <span className="text-sm font-medium">Made for Indian Businesses</span>
          <span className="text-xs bg-[#D81B60] px-2 py-0.5 rounded-full">New</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          Streamline Your Business
          <br />
          <GradientText>With Distropal</GradientText>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-10"
        >
          India&apos;s most powerful ERP solution designed for distributors, retailers, 
          and manufacturers. GST-compliant, multi-location, and built for scale.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="primary" size="lg">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button variant="secondary" size="lg">
            <Play className="w-5 h-5" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#D81B60]/30 to-[#ff6b9d]/30 rounded-2xl blur-2xl" />
          
          {/* Dashboard Mockup */}
          <div className="relative glass rounded-2xl p-2 glow-box">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden">
              {/* Browser Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-gray-700/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-700/50 rounded-full px-4 py-1 text-sm text-gray-400 max-w-md mx-auto">
                    app.distropal.in/dashboard
                  </div>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-6 min-h-[400px]">
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Total Revenue', value: '₹24.5L', change: '+12%', color: 'from-[#D81B60] to-[#ff6b9d]' },
                    { label: 'Orders Today', value: '156', change: '+8%', color: 'from-blue-500 to-cyan-500' },
                    { label: 'Active Customers', value: '2,340', change: '+15%', color: 'from-green-500 to-emerald-500' },
                    { label: 'Inventory Items', value: '12,450', change: '+3%', color: 'from-orange-500 to-yellow-500' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                      className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50"
                    >
                      <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-xs mt-1 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent font-semibold`}>
                        {stat.change} this month
                      </p>
                    </motion.div>
                  ))}
                </div>
                
                {/* Chart Placeholder */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <p className="text-sm text-gray-400 mb-4">Revenue Overview</p>
                    <div className="flex items-end gap-2 h-32">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 1.2 + i * 0.05, duration: 0.5 }}
                          className="flex-1 bg-gradient-to-t from-[#D81B60] to-[#ff6b9d] rounded-t-sm"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
                    <p className="text-sm text-gray-400 mb-4">Top Products</p>
                    <div className="space-y-3">
                      {['Tata Salt 1kg', 'Amul Butter 500g', 'Parle-G Biscuits'].map((product, i) => (
                        <div key={product} className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#D81B60]' : i === 1 ? 'bg-blue-500' : 'bg-green-500'}`} />
                          <span className="text-xs text-gray-300 truncate">{product}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1], y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


