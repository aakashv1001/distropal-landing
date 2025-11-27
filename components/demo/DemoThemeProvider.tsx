"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes/dist/types";
import { useEffect } from "react";
import { useTheme } from "next-themes";

export function DemoThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider 
      attribute="data-demo-theme"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="demo-theme"
      disableTransitionOnChange={false}
      {...props}
      themes={['light', 'dark']}
      value={{
        light: 'light',
        dark: 'dark',
      }}
    >
      <ThemeApplier>
        {children}
      </ThemeApplier>
    </NextThemesProvider>
  );
}

function ThemeApplier({ children }: { children: React.ReactNode }) {
  const { theme, resolvedTheme } = useTheme();
  
  useEffect(() => {
    // Only apply theme to demo container, never to document
    const demoContainer = document.querySelector('[data-demo-container]');
    if (demoContainer) {
      const currentTheme = theme === "system" ? resolvedTheme : theme;
      // Remove any theme classes from document/html to prevent app-wide changes
      document.documentElement.classList.remove('light', 'dark');
      document.body.classList.remove('light', 'dark');
      
      // Apply theme only to demo container and all child elements
      demoContainer.classList.remove('light', 'dark');
      if (currentTheme) {
        demoContainer.classList.add(currentTheme);
        // Also add to demo-theme-container class for CSS targeting
        demoContainer.classList.add('demo-theme-container');
      }
      
      // Force re-render of theme-dependent elements
      const event = new CustomEvent('demo-theme-change', { detail: { theme: currentTheme } });
      window.dispatchEvent(event);
    }
  }, [theme, resolvedTheme]);

  return <>{children}</>;
}

