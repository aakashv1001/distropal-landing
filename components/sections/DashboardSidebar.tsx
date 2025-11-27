'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronDown, 
  ChevronUp, 
  LayoutDashboard, 
  Users, 
  Store, 
  ShoppingCart, 
  Package, 
  ClipboardList, 
  LogOut,
  BadgeIndianRupee,
  X,
  Menu,
  Plus,
  Building,
  MapPin,
  Warehouse,
  Truck,
  IndianRupee,
  Settings,
  ArrowRight,
  Sparkles,
  MessageSquareMore,
  Target,
  CalendarCheck2,
  Wallet,
} from 'lucide-react'
import { BRAND_COLORS, getNavColor } from '@/lib/mockNavColors'

interface NavItem {
  label: string
  path?: string
  icon: React.ReactNode
  subItems?: { label: string; path: string; icon?: React.ReactNode }[]
  badge?: number
  color: string
  bgColor: string
}

export default function DashboardSidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({
    purchase: false,
    product: false,
    sales: false,
    'Inventory': false,
    'Expense': false,
    'order tracking': false,
    'target': false,
    add: false,
  })
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [hoveredDropdownItem, setHoveredDropdownItem] = useState<string | null>(null)
  const [activeSection] = useState('dashboard')
  const isMobile = false // Always desktop for demo

  const toggleDropdown = (key: string) => {
    setOpenDropdowns(prev => {
      const newState = Object.keys(prev).reduce((acc, dropdownKey) => {
        acc[dropdownKey] = false
        return acc
      }, {} as Record<string, boolean>)
      newState[key] = !prev[key]
      return newState
    })
  }

  const navItems: NavItem[] = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard size={24} />,
      color: getNavColor('dashboard', 'primary'),
      bgColor: getNavColor('dashboard', 'background'),
    },
    {
      label: 'Product',
      icon: <Package size={24} />,
      subItems: [
        { label: 'Product Creation', path: '/product/product', icon: <Package size={16} /> },
        { label: 'Price List', path: '/product/price-list', icon: <BadgeIndianRupee size={16} /> },
      ],
      color: getNavColor('product', 'primary'),
      bgColor: getNavColor('product', 'background'),
    },
    {
      label: 'Purchase',
      icon: <ShoppingCart size={24} />,
      subItems: [
        { label: 'Vendor', path: '/purchase/vendor', icon: <Store size={16} /> },
        { label: 'Purchase Order', path: '/purchase/order', icon: <ClipboardList size={16} /> },
        { label: 'Purchase Bill', path: '/purchase/bill', icon: <BadgeIndianRupee size={16} /> },
      ],
      color: getNavColor('purchase', 'primary'),
      bgColor: getNavColor('purchase', 'background'),
    },
    {
      label: 'Sales',
      icon: <IndianRupee size={24} style={{ color: getNavColor('sales', 'primary') }} />,
      subItems: [
        { label: 'Enquiry', path: '/sales/enquiry', icon: <MessageSquareMore size={16} /> },
        { label: 'Customer Creation', path: '/sales/creation', icon: <Users size={16} /> },
        { label: 'Quotation', path: '/sales/quotation', icon: <ClipboardList size={16} /> },
        { label: 'Sales Order', path: '/sales/order', icon: <ShoppingCart size={16} /> },
        { label: 'Sales Invoice', path: '/sales/invoice', icon: <BadgeIndianRupee size={16} /> },
        { label: 'Collections', path: '/sales/collections', icon: <Wallet size={16} /> },
      ],
      color: getNavColor('sales', 'primary'),
      bgColor: getNavColor('sales', 'background'),
    },
    {
      label: 'Inventory',
      icon: <Warehouse size={24} />,
      subItems: [
        { label: 'Stock Overview', path: '/inventory/stock', icon: <Package size={16} /> },
        { label: 'Warehouse Management', path: '/inventory/warehouse', icon: <Warehouse size={16} /> },
      ],
      color: getNavColor('inventory', 'primary'),
      bgColor: getNavColor('inventory', 'background'),
    },
    {
      label: 'Order',
      icon: <Truck size={24} />,
      path: '/order-tracking',
      color: getNavColor('order', 'primary'),
      bgColor: getNavColor('order', 'background'),
    },
    {
      label: 'Sales-Task',
      icon: <CalendarCheck2 size={24} />,
      path: '/sales-task',
      color: getNavColor('geoCheckIn', 'primary'),
      bgColor: getNavColor('geoCheckIn', 'background'),
    },
    {
      label: 'Target',
      icon: <Target size={24} />,
      path: '/target',
      color: getNavColor('target', 'primary'),
      bgColor: getNavColor('target', 'background'),
    },
    {
      label: 'Expense',
      icon: <BadgeIndianRupee size={24} />,
      subItems: [
        { label: 'Expenses', path: '/expenses/expense', icon: <BadgeIndianRupee size={16} /> },
        { label: 'Petty Cash', path: '/expenses/petty-cash', icon: <Store size={16} /> },
      ],
      color: getNavColor('expense', 'primary'),
      bgColor: getNavColor('expense', 'background'),
    },
  ]

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`relative transition-all duration-300 h-full ${
        isOpen ? 'w-64' : 'w-16'
      }`}
    >
      <div className="h-full bg-gray-900/95 backdrop-blur-lg border-r border-gray-700/50 flex flex-col min-h-[600px]">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
                <span className="text-sm font-bold text-white">D</span>
              </div>
              <span className="text-sm font-bold text-white">Distropal</span>
            </motion.div>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-white"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Sidebar Items */}
        <div className="flex-1 overflow-y-auto py-4 scrollbar-hide">
          <nav className="space-y-2 px-2">
            {navItems.map((item, index) => {
              const isDropdown = !!item.subItems
              const isDropdownOpen = isDropdown && openDropdowns[item.label.toLowerCase()]
              const isActive = activeSection === (item.path?.split('/')[1] || item.label.toLowerCase())
              const isHovered = hoveredItem === item.label

              return (
                <div key={item.label} className="relative flex flex-col">
                  {isDropdown ? (
                    <div className="relative">
                      <button
                        onClick={() => toggleDropdown(item.label.toLowerCase())}
                        onMouseEnter={() => setHoveredItem(item.label)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`w-full rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer h-12 ${
                          isDropdownOpen 
                            ? 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-300 dark:border-blue-600' 
                            : 'bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                        style={{
                          background: isHovered && !isDropdownOpen ? item.bgColor : undefined,
                        }}
                      >
                        <div className={`transition-all duration-300 ${
                          isDropdownOpen 
                            ? 'text-blue-600 dark:text-blue-400' 
                            : isActive 
                              ? 'text-blue-600 dark:text-blue-400' 
                              : ''
                        }`} style={{
                          color: isDropdownOpen 
                            ? undefined 
                            : isActive 
                              ? undefined 
                              : item.color
                        }}>
                          {item.icon}
                        </div>
                        <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-all duration-300 ${
                          isDropdownOpen 
                            ? 'bg-green-400 scale-100 opacity-100 shadow-lg shadow-green-400/50' 
                            : 'bg-gray-400 scale-75 opacity-60'
                        }`} />
                      </button>

                      {/* Dropdown Menu */}
                      <div className={`absolute ${isOpen ? 'left-full ml-2' : 'left-0'} top-0 transition-all duration-300 ease-out ${
                        isDropdownOpen 
                          ? 'opacity-100 scale-100 translate-x-0' 
                          : 'opacity-0 scale-95 translate-x-2 pointer-events-none'
                      }`}
                      style={{ zIndex: 60 }}>
                        <div className={`bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden transition-all duration-300 ${
                          isDropdownOpen ? 'min-w-[240px]' : ''
                        }`}>
                          {/* Dropdown Header */}
                          <div className={`px-4 py-3 border-b border-gray-100 dark:border-gray-700 ${
                            item.label === 'Purchase' 
                              ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
                              : item.label === 'Product'
                              ? 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20'
                              : item.label === 'Sales'
                              ? 'bg-gradient-to-r from-yellow-50 via-amber-50 to-orange-50 dark:from-yellow-900/20 dark:via-amber-900/20 dark:to-orange-900/20'
                              : item.label === 'Inventory'
                              ? 'bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20'
                              : item.label === 'Expense'
                              ? 'bg-gradient-to-r from-lime-50 to-green-50 dark:from-lime-900/20 dark:to-green-900/20'
                              : 'bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700'
                          }`}>
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                item.label === 'Purchase' 
                                  ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                  : item.label === 'Product'
                                  ? 'bg-gradient-to-br from-orange-500 to-amber-600'
                                  : item.label === 'Sales'
                                  ? 'bg-gradient-to-br from-yellow-400 to-amber-500'
                                  : item.label === 'Inventory'
                                  ? 'bg-gradient-to-br from-purple-500 to-violet-600'
                                  : item.label === 'Expense'
                                  ? 'bg-gradient-to-br from-lime-500 to-green-600'
                                  : ''
                              }`} style={{ backgroundColor: !['Purchase', 'Product', 'Sales', 'Inventory', 'Expense'].includes(item.label) ? item.bgColor : undefined }}>
                                {item.label === 'Sales' ? (
                                  <IndianRupee size={16} className="text-white drop-shadow-sm" />
                                ) : (
                                  <div className="text-white" style={{ color: 'white' }}>
                                    {item.icon}
                                  </div>
                                )}
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white text-xs">
                                  {item.label === 'Inventory' ? 'Inventory Management' : 
                                   item.label === 'Expense' ? 'Expense Tracking' : 
                                   item.label}
                                </h3>
                              </div>
                            </div>
                          </div>

                          {/* Dropdown Items */}
                          <div className="py-2">
                            {item.subItems?.map((subItem) => {
                              const getColorTheme = () => {
                                switch (item.label) {
                                  case 'Purchase':
                                    return {
                                      hover: 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-green-500 translate-x-1 bg-green-50 dark:bg-green-900/20' : 'text-gray-400 hover:text-green-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                  case 'Product':
                                    return {
                                      hover: 'bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 text-orange-700 dark:text-orange-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-orange-100 dark:bg-orange-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-orange-600 dark:text-orange-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-orange-500 translate-x-1 bg-orange-50 dark:bg-orange-900/20' : 'text-gray-400 hover:text-orange-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                  case 'Sales':
                                    return {
                                      hover: 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 text-yellow-700 dark:text-yellow-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-yellow-500 translate-x-1 bg-yellow-50 dark:bg-yellow-900/20' : 'text-gray-400 hover:text-yellow-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                  case 'Inventory':
                                    return {
                                      hover: 'bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 text-purple-700 dark:text-purple-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-purple-100 dark:bg-purple-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-purple-500 translate-x-1 bg-purple-50 dark:bg-purple-900/20' : 'text-gray-400 hover:text-purple-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                  case 'Expense':
                                    return {
                                      hover: 'bg-gradient-to-r from-lime-50 to-green-50 dark:from-lime-900/20 dark:to-green-900/20 text-lime-700 dark:text-lime-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-lime-100 dark:bg-lime-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-lime-600 dark:text-lime-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-lime-500 translate-x-1 bg-lime-50 dark:bg-lime-900/20' : 'text-gray-400 hover:text-lime-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                  default:
                                    return {
                                      hover: 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-700 dark:text-blue-300',
                                      iconBg: hoveredDropdownItem === subItem.path ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-700',
                                      iconColor: hoveredDropdownItem === subItem.path ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400',
                                      arrowBg: hoveredDropdownItem === subItem.path ? 'text-blue-500 translate-x-1 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700',
                                    }
                                }
                              }
                              const colorTheme = getColorTheme()

                              return (
                                <button
                                  key={subItem.path}
                                  onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    toggleDropdown(item.label.toLowerCase())
                                  }}
                                  onMouseEnter={() => setHoveredDropdownItem(subItem.path)}
                                  onMouseLeave={() => setHoveredDropdownItem(null)}
                                  className={`w-full flex items-center gap-3 py-3 px-4 text-xs transition-all duration-200 group relative overflow-hidden cursor-pointer border-none bg-transparent focus:outline-none hover:shadow-md hover:scale-[1.02] active:scale-[0.98] ${
                                    hoveredDropdownItem === subItem.path 
                                      ? colorTheme.hover + ' shadow-lg transform scale-[1.02]'
                                      : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50/30 dark:hover:from-gray-700/50 dark:hover:to-blue-900/10 hover:text-gray-900 dark:hover:text-white'
                                  }`}
                                >
                                  {subItem.icon && (
                                    <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 flex-shrink-0 cursor-pointer hover:scale-110 ${colorTheme.iconBg}`}>
                                      <div className={`transition-all duration-200 ${colorTheme.iconColor}`}>
                                        {subItem.icon}
                                      </div>
                                    </div>
                                  )}
                                  <span className="font-medium flex-1 text-left cursor-pointer select-none text-xs">
                                    {subItem.label}
                                  </span>
                                  <div className={`cursor-pointer transition-all duration-200 flex-shrink-0 p-1 rounded hover:scale-110 ${colorTheme.arrowBg}`}>
                                    <ArrowRight size={14} />
                                  </div>
                                  {hoveredDropdownItem === subItem.path && (
                                    <div className="absolute top-1 right-1 pointer-events-none">
                                      <Sparkles size={12} className="text-blue-400 animate-pulse" />
                                    </div>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                      onMouseEnter={() => setHoveredItem(item.label)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`w-full rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer h-12 ${
                        isActive 
                          ? 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-300 dark:border-blue-600' 
                          : 'bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                      style={{
                        background: isHovered && !isActive ? item.bgColor : undefined,
                      }}
                    >
                      <div className={`transition-all duration-300 ${
                        isActive 
                          ? 'text-blue-600 dark:text-blue-400' 
                          : ''
                      }`} style={{
                        color: isActive 
                          ? undefined 
                          : item.color
                      }}>
                        {item.icon}
                      </div>
                      {isActive && (
                        <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-blue-400 scale-100 opacity-100 shadow-lg shadow-blue-400/50 animate-pulse" />
                      )}
                    </button>
                  )}
                  {isOpen && (
                    <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 text-center truncate px-2">
                      {item.label}
                    </span>
                  )}
                </div>
              )
            })}

            {/* Quick Add Button */}
            <div className="relative flex flex-col items-center mt-4">
              <button 
                onClick={() => toggleDropdown('add')}
                onMouseEnter={() => setHoveredItem('add')}
                onMouseLeave={() => setHoveredItem(null)}
                className={`w-full rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer h-12 ${
                  openDropdowns.add 
                    ? 'bg-gradient-to-br from-distropal/20 to-distropal-dark/20 dark:from-distropal/30 dark:to-distropal-dark/30 border-2 border-distropal/50 dark:border-distropal/70' 
                    : 'bg-gradient-to-br from-distropal to-distropal-dark border border-distropal/50 hover:border-distropal/70'
                }`}
              >
                <Plus size={20} className={`transition-all duration-300 ${
                  openDropdowns.add 
                    ? 'text-distropal dark:text-distropal-dark' 
                    : 'text-white'
                }`} />
                <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-all duration-300 ${
                  openDropdowns.add 
                    ? 'bg-green-400 scale-100 opacity-100 shadow-lg shadow-green-400/50' 
                    : 'bg-white/60 scale-75 opacity-60'
                }`} />
              </button>
              {isOpen && (
                <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 text-center">Quick Add</span>
              )}
            </div>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-700/50">
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 p-2 rounded-lg bg-gray-800/50"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#D81B60] to-[#ff6b9d] flex items-center justify-center">
                <span className="text-xs font-bold text-white">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">Admin User</p>
                <p className="text-[10px] text-gray-400 truncate">admin@distropal.in</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
