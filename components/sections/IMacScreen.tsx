'use client'
import { ReactNode } from 'react'

interface IMacScreenProps {
  children: ReactNode
}

export default function IMacScreen({ children }: IMacScreenProps) {
  return (
    <div className="relative w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto px-1 sm:px-2 md:px-4 scale-90 sm:scale-100 origin-center">
      {/* Computer Monitor Screen */}
      <div className="relative bg-gradient-to-b from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 rounded-md sm:rounded-lg p-1.5 sm:p-2 md:p-3 shadow-xl sm:shadow-2xl">
        {/* Screen Bezel - Regular Monitor Style */}
        <div className="bg-black rounded-md sm:rounded-lg p-1 sm:p-1.5 md:p-2 relative" style={{ zIndex: 1, overflow: 'visible' }}>
          {/* Screen Content */}
          <div className="demo-screen-content rounded overflow-visible min-h-[300px] sm:min-h-[450px] md:min-h-[500px] relative" style={{ zIndex: 1 }}>
            {/* Browser Bar with Traffic Signals - Outermost */}
            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 px-1.5 sm:px-2 md:px-4 py-1 sm:py-1.5 md:py-2 demo-browser-bar border-b">
              <div className="flex gap-0.5 sm:gap-1 md:gap-2 flex-shrink-0">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full bg-red-500" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-1 sm:mx-2 md:mx-4 min-w-0">
                <div className="demo-url-bar rounded-full px-1.5 sm:px-2 md:px-4 py-0.5 sm:py-1 text-[9px] sm:text-[10px] md:text-xs max-w-full sm:max-w-md mx-auto text-center truncate">
                  app.distropal.in/dashboard
                </div>
              </div>
            </div>
            
            {/* Dashboard Demo Content - Inside traffic signal area */}
            <div className="w-full h-full relative" style={{ overflow: 'visible', zIndex: 1 }}>
              {children}
            </div>
          </div>
        </div>
      </div>
      
      {/* Monitor Stand - Simple rectangular base */}
      <div className="flex justify-center mt-1.5 sm:mt-2 md:mt-3">
        <div className="w-24 sm:w-32 md:w-40 h-1.5 sm:h-2 md:h-3 bg-gradient-to-b from-gray-400 to-gray-500 dark:from-gray-700 dark:to-gray-800 rounded-sm shadow-md sm:shadow-lg"></div>
      </div>
    </div>
  )
}

