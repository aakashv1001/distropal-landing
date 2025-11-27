'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, User, Settings, LogOut } from 'lucide-react'
import { DemoThemeToggle } from '@/components/demo/DemoThemeToggle'

export default function DemoHeader() {
  const [unreadCount] = useState(3) // Mock notification count

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-2 sm:p-4 flex justify-between items-center border-b"
    >
      <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
        {/* Distropal Brand */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer text-base sm:text-lg md:text-2xl lg:text-3xl font-bold text-[#D81B60] dark:text-[#D81B60] whitespace-nowrap"
        >
          Distropal
        </motion.h1>
        
        {/* User Info - Hidden on very small screens */}
        <div className="hidden sm:flex flex-col text-xs md:text-sm">
          <span className="font-medium text-gray-900 dark:text-white truncate">
            Admin User (Administrator)
          </span>
          <span className="text-gray-600 dark:text-gray-400 truncate">
            Demo Company
          </span>
        </div>
      </div>
      
      <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
        {/* Theme Toggle */}
        <DemoThemeToggle />

        {/* Settings Button - Hidden on mobile */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden sm:flex group relative h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 items-center justify-center"
        >
          <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:rotate-90 transition-all duration-300" />
        </motion.button>
        
        {/* Notifications Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700 flex items-center justify-center"
        >
          <Bell className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-black dark:text-white" />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 flex items-center justify-center h-4 w-4 text-[10px] font-bold rounded-full bg-[#D81B60] text-white"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.header>
  )
}

