"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function DemoThemeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [localDark, setLocalDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    const currentTheme = theme === "system" ? resolvedTheme : theme;
    setLocalDark(currentTheme === "dark");
  }, [theme, resolvedTheme]);

  const handleToggle = () => {
    setIsToggling(true);
    const newDarkMode = !localDark;
    setLocalDark(newDarkMode);
    setTheme(newDarkMode ? "dark" : "light");
    
    // Reset toggling state after animation
    setTimeout(() => setIsToggling(false), 500);
  };

  const renderButton = (isDark: boolean) => (
    <button
      onClick={handleToggle}
      className={`
        relative inline-flex items-center
        w-10 h-6 rounded-full 
        transition-all duration-500 ease-out
        outline-none
        ${isDark ? "bg-white/25 backdrop-blur-sm" : "bg-[#D81B60]"}
        hover:scale-105 active:scale-95
        shadow-md hover:shadow-lg
      `}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      type="button"
      aria-pressed={isDark}
      disabled={isToggling}
    >
      {/* Sliding knob */}
      <div
        className={`
          absolute top-0.5 w-5 h-5 rounded-full
          transition-transform duration-500 ease-out
          flex items-center justify-center
          ${isDark ? "translate-x-4 bg-white" : "translate-x-0.5 bg-white"}
          shadow-lg
        `}
      >
        {/* Icon container with rotation */}
        <div
          className={`
            transition-all duration-500 ease-out
            ${isDark ? "rotate-0" : "rotate-180"}
          `}
        >
          {isDark ? (
            <Moon className="w-3 h-3 text-[#D81B60] transition-colors duration-500" />
          ) : (
            <Sun className="w-3 h-3 text-[#D81B60] transition-colors duration-500" />
          )}
        </div>
      </div>
    </button>
  );

  if (!mounted) {
    return (
      <div className="w-10 h-6 rounded-full bg-gray-300 animate-pulse" />
    );
  }

  return renderButton(localDark);
}

