'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn } from '@/components/animations/FadeIn'
import { GradientText } from '@/components/ui/GradientText'
import { Button } from '@/components/ui/Button'
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  BarChart3, 
  Receipt,
  Target,
  Check,
  ArrowRight
} from 'lucide-react'

const tabs = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    title: 'Powerful Dashboard',
    description: 'Get a bird\'s eye view of your entire business. Track sales, inventory, and cash flow in real-time.',
    features: [
      'Real-time sales tracking',
      'Inventory alerts',
      'Cash flow overview',
      'Quick actions'
    ]
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Package,
    title: 'Smart Inventory Management',
    description: 'Manage stock across multiple godowns with automatic reorder points and batch tracking.',
    features: [
      'Multi-location tracking',
      'Batch & expiry management',
      'Auto reorder alerts',
      'Stock transfer'
    ]
  },
  {
    id: 'order-tracking',
    label: 'Order Tracking',
    icon: Truck,
    title: 'Real-Time Order Tracking',
    description: 'Track your orders from placement to delivery with real-time updates and status notifications.',
    features: [
      'Real-time order status',
      'Delivery tracking',
      'Status notifications',
      'Order history'
    ]
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Make data-driven decisions with comprehensive reports and analytics.',
    features: [
      'Sales analytics',
      'Profit & loss reports',
      'Customer insights',
      'Export to Excel/Tally'
    ]
  },
  {
    id: 'sales-invoice',
    label: 'Sales Invoice',
    icon: Receipt,
    title: 'GST-Ready Sales Invoicing',
    description: 'Create professional sales invoices with automatic GST calculation. Easily convert quotations to sales orders and sales orders to invoices.',
    features: [
      'GST compliant invoices',
      'Automatic tax calculation',
      'Detailed product breakdown',
      'Easy quotation to sales order to invoice flow'
    ]
  },
  {
    id: 'target-management',
    label: 'Target Management',
    icon: Target,
    title: 'Comprehensive Target Management',
    description: 'Manage and track targets across organization, branches, brands, models, categories, retailers, and sales persons with real-time status updates.',
    features: [
      'Multi-level target tracking',
      'Organization & branch targets',
      'Brand, model & category targets',
      'Sales person performance tracking'
    ]
  }
]

export default function Demo() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const activeContent = tabs.find(tab => tab.id === activeTab)

  return (
    <section id="demo" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D81B60]/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#ff6b9d]/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <span className="text-[#D81B60] font-semibold text-sm uppercase tracking-wider">
            Product Tour
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            See <GradientText>Distropal</GradientText> in Action
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore the powerful features that make Distropal the choice of thousands of Indian businesses
          </p>
        </FadeIn>

        {/* Demo Container */}
        <FadeIn delay={0.2}>
          <div className="glass rounded-3xl p-2 md:p-4 glow-box">
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-6 p-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-[#D81B60] to-[#c71a4f] text-white shadow-lg shadow-[#D81B60]/30'
                      : 'bg-white/5 dark:bg-white/5 text-gray-700 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Content Area */}
            <div className="grid lg:grid-cols-2 gap-8 p-4 md:p-8">
              {/* Left - Info */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-center"
                >
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {activeContent?.title}
                  </h3>
                  <p className="text-gray-400 text-lg mb-6">
                    {activeContent?.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {activeContent?.features.map((feature, index) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <Button variant="primary" className="w-fit">
                    Try it Free
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              </AnimatePresence>

              {/* Right - Mockup */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-xl overflow-hidden border border-gray-300 dark:border-gray-700/50">
                    {/* Browser Bar */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-gray-200/50 dark:bg-gray-800/50 border-b border-gray-300 dark:border-gray-700/50">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500 dark:bg-red-400 shadow-sm dark:shadow-red-500/30" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500 dark:bg-yellow-400 shadow-sm dark:shadow-yellow-500/30" />
                        <div className="w-3 h-3 rounded-full bg-green-500 dark:bg-green-400 shadow-sm dark:shadow-green-500/30" />
                      </div>
                    </div>
                    
                    {/* Screen Content */}
                    <div className="p-4 min-h-[300px] md:min-h-[350px] bg-white dark:bg-transparent">
                      {activeTab === 'dashboard' && (
                        <DashboardMockup />
                      )}
                      {activeTab === 'inventory' && (
                        <InventoryMockup />
                      )}
                      {activeTab === 'order-tracking' && (
                        <OrderTrackingMockup />
                      )}
                      {activeTab === 'reports' && (
                        <ReportsMockup />
                      )}
                      {activeTab === 'sales-invoice' && (
                        <SalesInvoiceMockup />
                      )}
                      {activeTab === 'target-management' && (
                        <TargetManagementMockup />
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// Mockup Components
function DashboardMockup() {
  return (
    <div className="w-full h-full">
      <img 
        src="/dashboard.png.png" 
        alt="Distropal Dashboard" 
        className="w-full h-auto rounded-lg object-contain"
      />
    </div>
  )
}

function InventoryMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700/50">
        <span className="text-sm text-gray-900 dark:text-white">Search products...</span>
        <Package className="w-4 h-4 text-gray-600 dark:text-gray-500" />
      </div>
      {[
        { name: 'Tata Salt 1kg', stock: 450, status: 'In Stock' },
        { name: 'Amul Butter 500g', stock: 23, status: 'Low Stock' },
        { name: 'Parle-G 800g', stock: 0, status: 'Out of Stock' }
      ].map((item) => (
        <div key={item.name} className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700/50 flex justify-between items-center">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
            <p className="text-xs text-gray-600 dark:text-gray-500">{item.stock} units</p>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${
            item.status === 'In Stock' ? 'bg-green-500/20 text-green-400' :
            item.status === 'Low Stock' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {item.status}
          </span>
        </div>
      ))}
    </div>
  )
}

function OrderTrackingMockup() {
  return (
    <div className="w-full h-full">
      <img 
        src="/order-tracking.png.png" 
        alt="Distropal Order Tracking" 
        className="w-full h-auto rounded-lg object-contain"
      />
    </div>
  )
}

function ReportsMockup() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700/50">
          <p className="text-xs text-gray-600 dark:text-gray-500">This Month</p>
          <p className="text-xl font-bold text-green-400">₹24.5L</p>
          <p className="text-xs text-green-400">↑ 12% vs last month</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700/50">
          <p className="text-xs text-gray-600 dark:text-gray-500">Gross Profit</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">₹4.2L</p>
          <p className="text-xs text-gray-600 dark:text-gray-500">17.1% margin</p>
        </div>
      </div>
      <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-3 border border-gray-200 dark:border-gray-700/50">
        <p className="text-xs text-gray-600 dark:text-gray-500 mb-2">Top Categories</p>
        <div className="space-y-2">
          {['FMCG', 'Dairy', 'Beverages'].map((cat, i) => (
            <div key={cat} className="flex items-center gap-2">
              <div className="flex-1 bg-gray-200 dark:bg-gray-700/50 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] h-full rounded-full"
                  style={{ width: `${90 - i * 20}%` }}
                />
              </div>
              <span className="text-xs w-16 text-gray-900 dark:text-white">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SalesInvoiceMockup() {
  return (
    <div className="w-full h-full">
      <img 
        src="/sales-invoice.png.png" 
        alt="Distropal Sales Invoice" 
        className="w-full h-auto rounded-lg object-contain"
      />
    </div>
  )
}

function TargetManagementMockup() {
  return (
    <div className="w-full h-full">
      <img 
        src="/target.png.png" 
        alt="Distropal Target Management" 
        className="w-full h-auto rounded-lg object-contain"
      />
    </div>
  )
}


