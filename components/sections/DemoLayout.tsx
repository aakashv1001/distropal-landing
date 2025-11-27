'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import DemoHeader from './DemoHeader'
import DashboardPreview from './DashboardPreview'
import { BRAND_COLORS } from '@/lib/mockNavColors'
import { DemoThemeProvider } from '@/components/demo/DemoThemeProvider'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  IndianRupee,
  Warehouse,
  Truck,
  Target,
  Plus,
  MessageSquareMore,
  Users,
  ClipboardList,
  BadgeIndianRupee,
  Store,
  Wallet,
  CalendarCheck2
} from 'lucide-react'
import { getNavColor } from '@/lib/mockNavColors'

export default function DemoLayout() {
  const [isMobile, setIsMobile] = useState(false)
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    const checkIsMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
    }
    
    checkIsMobile()
    window.addEventListener('resize', checkIsMobile)
    
    return () => {
      window.removeEventListener('resize', checkIsMobile)
    }
  }, [])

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

  const navItems = [
    {
      label: 'Dashboard',
      icon: <LayoutDashboard size={isMobile ? 18 : 24} />,
      color: getNavColor('dashboard', 'primary'),
      bgColor: getNavColor('dashboard', 'background'),
    },
    {
      label: 'Product',
      icon: <Package size={isMobile ? 18 : 24} />,
      subItems: [
        { label: 'Product Creation', path: '/product/product', icon: <Package size={16} /> },
        { label: 'Price List', path: '/product/price-list', icon: <BadgeIndianRupee size={16} /> },
      ],
      color: getNavColor('product', 'primary'),
      bgColor: getNavColor('product', 'background'),
    },
    {
      label: 'Purchase',
      icon: <ShoppingCart size={isMobile ? 18 : 24} />,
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
      icon: <IndianRupee size={isMobile ? 18 : 24} style={{ color: getNavColor('sales', 'primary') }} />,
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
      icon: <Warehouse size={isMobile ? 18 : 24} />,
      subItems: [
        { label: 'Stock Overview', path: '/inventory/stock', icon: <Package size={16} /> },
        { label: 'Warehouse Management', path: '/inventory/warehouse', icon: <Warehouse size={16} /> },
      ],
      color: getNavColor('inventory', 'primary'),
      bgColor: getNavColor('inventory', 'background'),
    },
    {
      label: 'Order',
      icon: <Truck size={isMobile ? 18 : 24} />,
      color: getNavColor('order', 'primary'),
      bgColor: getNavColor('order', 'background'),
    },
    {
      label: 'Sales-Task',
      icon: <CalendarCheck2 size={isMobile ? 18 : 24} />,
      color: getNavColor('geoCheckIn', 'primary'),
      bgColor: getNavColor('geoCheckIn', 'background'),
    },
    {
      label: 'Target',
      icon: <Target size={isMobile ? 18 : 24} />,
      color: getNavColor('target', 'primary'),
      bgColor: getNavColor('target', 'background'),
    },
  ]

  return (
    <DemoThemeProvider>
       <div 
         data-demo-container
         className="min-h-[320px] sm:min-h-[450px] flex flex-col relative overflow-hidden demo-theme-container"
       >
      {/* Sticky Header - Always at top of demo container */}
      <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
        <DemoHeader />
      </header>
      
      {/* Main content that grows to fill available space */}
      <main className="flex-1 overflow-y-auto p-1.5 sm:p-2 md:p-4 relative">
        {/* Dashboard Container - No left sidebar */}
         <div className="w-full h-full">
           <div className="demo-dashboard-wrapper rounded-lg sm:rounded-xl overflow-hidden relative h-full min-h-[260px] sm:min-h-[380px]">
            {/* Dashboard Content - Full width */}
            <div className="w-full">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer with Dock Navigation - Positioned higher up */}
      <footer className="sticky bottom-2 sm:bottom-4 bg-transparent py-1 sm:py-2 z-[9999] mt-auto">
        <div 
          data-sidebar-container
          className="flex justify-center items-center w-full relative px-2"
          style={{ 
            pointerEvents: 'none',
            isolation: 'isolate',
            zIndex: 9999
          }}
        >
          <div 
            data-dock-navigation
            className="flex items-center demo-sidebar backdrop-blur-xl rounded-xl sm:rounded-2xl border shadow-2xl gap-1.5 sm:gap-2 md:gap-4 px-2 sm:px-4 md:px-12 py-2 sm:py-3 md:py-4 overflow-x-auto scrollbar-hide relative"
            style={{
              zIndex: 9999, 
              pointerEvents: 'auto',
              boxShadow: `0 0 20px ${BRAND_COLORS.primaryTransparent}, 0 0 40px ${BRAND_COLORS.primaryTransparent}, 0 0 60px ${BRAND_COLORS.primaryTransparent}`
            }}
          >
            {/* Navigation Items - Matching original sidebar style */}
            {navItems.map((item) => {
              const isDropdown = !!item.subItems
              const isDropdownOpen = isDropdown && openDropdowns[item.label.toLowerCase()]
              const isActive = item.label === 'Dashboard'
              const isHovered = hoveredItem === item.label

              return (
                <div key={item.label} className="relative flex flex-col items-center" style={{ zIndex: 10000 }}>
                  {isDropdown ? (
                    <div className="relative" style={{ zIndex: 10000 }}>
                      <button
                        onClick={() => toggleDropdown(item.label.toLowerCase())}
                        onMouseEnter={() => !isMobile && setHoveredItem(item.label)}
                        onMouseLeave={() => !isMobile && setHoveredItem(null)}
                         className={`rounded-lg sm:rounded-xl flex items-center justify-center shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 demo-sidebar-item ${
                          isDropdownOpen 
                            ? 'demo-sidebar-item-active' 
                            : ''
                        }`}
                        style={{
                          background: !isMobile && isHovered && !isDropdownOpen ? item.bgColor : undefined,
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
                      <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 transition-all duration-300 ease-out ${
                        isDropdownOpen 
                          ? 'opacity-100 scale-100 translate-y-0' 
                          : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                      }`}
                      style={{ zIndex: 10000 }}>
                         <div className="demo-sidebar-dropdown backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl border overflow-hidden transition-all duration-300 min-w-[200px] sm:min-w-[240px]">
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
                                  : ''
                              }`} style={{ backgroundColor: !['Purchase', 'Product', 'Sales', 'Inventory'].includes(item.label) ? item.bgColor : undefined }}>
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
                                  {item.label === 'Inventory' ? 'Inventory Management' : item.label}
                                </h3>
                              </div>
                            </div>
                          </div>

                          {/* Dropdown Items */}
                          <div className="py-2">
                            {item.subItems?.map((subItem) => (
                              <button
                                key={subItem.path}
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  toggleDropdown(item.label.toLowerCase())
                                }}
                                className="w-full flex items-center gap-3 py-3 px-4 text-xs transition-all duration-200 group relative overflow-hidden cursor-pointer border-none bg-transparent focus:outline-none hover:shadow-md hover:scale-[1.02] active:scale-[0.98] demo-sidebar-dropdown-item"
                              >
                                {subItem.icon && (
                                  <div className="w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 flex-shrink-0 cursor-pointer hover:scale-110 demo-sidebar-dropdown-icon">
                                    <div className="transition-all duration-200 demo-sidebar-dropdown-icon-color">
                                      {subItem.icon}
                                    </div>
                                  </div>
                                )}
                                <span className="font-medium flex-1 text-left cursor-pointer select-none text-xs">
                                  {subItem.label}
                                </span>
                              </button>
                            ))}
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
                      onMouseEnter={() => !isMobile && setHoveredItem(item.label)}
                      onMouseLeave={() => !isMobile && setHoveredItem(null)}
                         className={`rounded-lg sm:rounded-xl flex items-center justify-center shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 demo-sidebar-item ${
                        isActive 
                          ? 'demo-sidebar-item-active' 
                          : ''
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
                  <span className="text-[10px] sm:text-xs demo-sidebar-label mt-1 sm:mt-2 font-medium max-w-[80px] sm:max-w-[100px] text-center truncate">
                    {item.label}
                  </span>
                </div>
              )
            })}
            
            {/* Quick Add Button */}
            <div className="relative flex flex-col items-center">
              <button 
                onClick={() => toggleDropdown('add')}
                onMouseEnter={() => !isMobile && setHoveredItem('add')}
                onMouseLeave={() => !isMobile && setHoveredItem(null)}
                 className={`rounded-lg sm:rounded-xl flex items-center justify-center shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-300 transform relative overflow-hidden group cursor-pointer w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 ${
                   openDropdowns.add 
                     ? 'bg-gradient-to-br from-distropal/20 to-distropal-dark/20 dark:from-distropal/30 dark:to-distropal-dark/30 border-2 border-distropal/50 dark:border-distropal/70' 
                     : 'bg-gradient-to-br from-distropal to-distropal-dark border border-distropal/50 hover:border-distropal/70'
                 }`}
               >
                 <Plus size={16} className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${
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
               <span className="text-[10px] sm:text-xs demo-sidebar-label mt-1 sm:mt-2 font-medium">Quick Add</span>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </DemoThemeProvider>
  )
}

