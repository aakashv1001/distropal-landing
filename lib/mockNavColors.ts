// Mock navigation colors for demo sidebar
export const BRAND_COLORS = {
  primary: '#D81B60',
  primaryDark: '#c71a4f',
  primaryTransparent: 'rgba(216, 27, 96, 0.15)'
}

export const getNavColor = (section: string, type: 'primary' | 'background'): string => {
  const colors: Record<string, { primary: string; background: string }> = {
    dashboard: { primary: '#3b82f6', background: 'rgba(59, 130, 246, 0.1)' },
    product: { primary: '#f97316', background: 'rgba(249, 115, 22, 0.1)' },
    purchase: { primary: '#10b981', background: 'rgba(16, 185, 129, 0.1)' },
    sales: { primary: '#eab308', background: 'rgba(234, 179, 8, 0.1)' },
    inventory: { primary: '#a855f7', background: 'rgba(168, 85, 247, 0.1)' },
    order: { primary: '#06b6d4', background: 'rgba(6, 182, 212, 0.1)' },
    geoCheckIn: { primary: '#ec4899', background: 'rgba(236, 72, 153, 0.1)' },
    target: { primary: '#f43f5e', background: 'rgba(244, 63, 94, 0.1)' },
    expense: { primary: '#84cc16', background: 'rgba(132, 204, 22, 0.1)' }
  }
  
  return colors[section]?.[type] || colors.dashboard[type]
}

