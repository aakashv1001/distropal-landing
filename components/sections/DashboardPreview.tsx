'use client'
import { motion } from 'framer-motion'
import { 
  Users, 
  ShoppingCart, 
  ReceiptIndianRupee, 
  Package,
  CreditCard,
  FileText,
  Warehouse,
  AlertTriangle,
  Truck,
  Activity,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'
import { generateMockDashboardData, formatCurrency, formatNumber } from '@/lib/mockDashboardData'

export default function DashboardPreview() {
  const mockData = generateMockDashboardData()

  return (
    <div className="w-full h-full rounded-xl overflow-hidden demo-dashboard-container">
      {/* Dashboard Content */}
      <div className="p-2 sm:p-3 md:p-4 min-h-[240px] sm:min-h-[320px] max-h-[280px] sm:max-h-[360px] overflow-y-auto scrollbar-hide">
        {/* Dashboard Title */}
        <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 demo-dashboard-title text-left">Dashboard</h2>
        
        {/* Financial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
          {/* Payables Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#D81B60]" />
                <span className="text-xs text-gray-400">Total Payables</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D81B60]/20 text-[#D81B60] text-[10px]">
                <TrendingUp className="w-3 h-3" />
                <span>12.5%</span>
              </div>
            </div>
            <div className="text-lg font-bold demo-text-primary mb-2">
              {formatCurrency(mockData.financialData.payables.total)}
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#D81B60]/70"></div>
                <span className="text-gray-400">Due: {formatCurrency(mockData.financialData.payables.due)}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span className="text-gray-400">Overdue: {formatCurrency(mockData.financialData.payables.overdue)}</span>
              </div>
            </div>
            <div className="mt-2 flex h-1 demo-progress-bg rounded-full overflow-hidden">
              <div 
                className="bg-[#D81B60]/70"
                style={{ width: `${(mockData.financialData.payables.due / mockData.financialData.payables.total) * 100}%` }}
              ></div>
              <div 
                className="bg-orange-500"
                style={{ width: `${(mockData.financialData.payables.overdue / mockData.financialData.payables.total) * 100}%` }}
              ></div>
            </div>
          </motion.div>

          {/* Receivables Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-green-400" />
                <span className="text-xs text-gray-400">Total Receivables</span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px]">
                <span>↘</span>
                <span>8.3%</span>
              </div>
            </div>
            <div className="text-lg font-bold text-white mb-2">
              {formatCurrency(mockData.financialData.receivables.total)}
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-300"></div>
                <span className="text-gray-400">Due: {formatCurrency(mockData.financialData.receivables.due)}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span className="text-gray-400">Overdue: {formatCurrency(mockData.financialData.receivables.overdue)}</span>
              </div>
            </div>
            <div className="mt-2 flex h-1 demo-progress-bg rounded-full overflow-hidden">
              <div 
                className="bg-green-300"
                style={{ width: `${(mockData.financialData.receivables.due / mockData.financialData.receivables.total) * 100}%` }}
              ></div>
              <div 
                className="bg-orange-500"
                style={{ width: `${(mockData.financialData.receivables.overdue / mockData.financialData.receivables.total) * 100}%` }}
              ></div>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
          {[
            { 
              title: 'Total Users', 
              value: formatNumber(mockData.statsData.totalUsers), 
              icon: Users, 
              trend: '+12%',
              desc: '+31 this month'
            },
            { 
              title: 'Products', 
              value: formatNumber(mockData.statsData.totalProducts), 
              icon: Package, 
              trend: '+8%',
              desc: '+89 this month'
            },
            { 
              title: 'Revenue', 
              value: formatCurrency(mockData.statsData.totalRevenue), 
              icon: ReceiptIndianRupee, 
              trend: '+15%',
              desc: 'Highest in June'
            },
            { 
              title: 'Orders', 
              value: formatNumber(mockData.statsData.totalOrders), 
              icon: ShoppingCart, 
              trend: '-2%',
              desc: 'Slight dip'
            }
          ].map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="demo-card rounded-lg p-2 sm:p-3 border"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-400">{stat.title}</span>
                <stat.icon className="w-4 h-4 text-gray-500" />
              </div>
              <div className="text-base font-bold demo-text-primary mb-1">{stat.value}</div>
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px]">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  <span>{stat.trend}</span>
                </div>
                <span className="text-[10px] text-gray-500">{stat.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
          {/* Warehouse Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Warehouses</span>
              <Warehouse className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-lg font-bold text-white mb-2">{mockData.warehouseStats.totalWarehouses}</div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-gray-400">Active</span>
                </div>
                <span className="demo-text-primary font-semibold">{mockData.warehouseStats.activeWarehouses}</span>
              </div>
              <div className="flex h-1 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500"
                  style={{ width: `${mockData.warehouseStats.utilizationPercentage}%` }}
                ></div>
              </div>
              <div className="text-[10px] text-gray-500">
                {formatNumber(mockData.warehouseStats.currentUtilization)} / {formatNumber(mockData.warehouseStats.totalCapacity)} units
              </div>
            </div>
          </motion.div>

          {/* Low Stock Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Low Stock Alerts</span>
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
            </div>
            <div className="text-lg font-bold text-white mb-2">{mockData.lowStockAlerts.totalAlerts}</div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Out of Stock</span>
                <span className="text-[#D81B60] font-semibold">{mockData.lowStockAlerts.outOfStockAlerts}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Low Stock</span>
                <span className="text-yellow-400 font-semibold">{mockData.lowStockAlerts.lowStockAlerts}</span>
              </div>
            </div>
          </motion.div>

          {/* Incoming Shipments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Incoming Shipments</span>
              <Truck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-lg font-bold text-white mb-2">{mockData.incomingShipments.totalShipments}</div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Arriving Today</span>
                <span className="text-green-400 font-semibold">{mockData.incomingShipments.arrivingToday}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">In Transit</span>
                <span className="text-blue-400 font-semibold">{mockData.incomingShipments.inTransit}</span>
              </div>
            </div>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="demo-card rounded-lg p-2 sm:p-3 border"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Transactions</span>
              <Activity className="w-4 h-4 text-green-400" />
            </div>
            <div className="text-lg font-bold text-white mb-2">{formatNumber(mockData.recentTransactions.totalTransactions)}</div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Today</span>
                <span className="text-green-400 font-semibold">{mockData.recentTransactions.todayTransactions}</span>
              </div>
              <div className="text-[10px] text-gray-500">
                Total: {formatCurrency(mockData.recentTransactions.totalAmount)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}


