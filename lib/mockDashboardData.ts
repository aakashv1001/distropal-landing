// Mock data generator for dashboard preview in Hero section

export const generateMockDashboardData = () => {
  // Financial Data
  const financialData = {
    payables: {
      total: 2450000,
      due: 1800000,
      overdue: 650000,
      trend: 12.5
    },
    receivables: {
      total: 3200000,
      due: 2500000,
      overdue: 700000,
      trend: -8.3
    }
  };

  // Stats Data
  const statsData = {
    totalUsers: 12450,
    totalProducts: 3450,
    totalRevenue: 24500000,
    totalOrders: 1560
  };

  // Warehouse Stats
  const warehouseStats = {
    totalWarehouses: 8,
    activeWarehouses: 7,
    inactiveWarehouses: 1,
    totalCapacity: 50000,
    currentUtilization: 38500,
    utilizationPercentage: 77
  };

  // Low Stock Alerts
  const lowStockAlerts = {
    totalAlerts: 12,
    outOfStockAlerts: 3,
    lowStockAlerts: 6,
    inStockAlerts: 3,
    items: [
      {
        id: 1,
        itemName: 'Tata Salt 1kg',
        skuCode: 'TS-1KG-001',
        currentStock: 0,
        reorderLevel: 50,
        warehouseLocation: 'Main Warehouse',
        urgency: 'out-of-stock' as const,
        status: 'Out of Stock' as const
      },
      {
        id: 2,
        itemName: 'Amul Butter 500g',
        skuCode: 'AB-500G-001',
        currentStock: 15,
        reorderLevel: 50,
        warehouseLocation: 'Power House',
        urgency: 'low-stock' as const,
        status: 'Low Stock' as const
      },
      {
        id: 3,
        itemName: 'Parle-G Biscuits 800g',
        skuCode: 'PG-800G-001',
        currentStock: 8,
        reorderLevel: 30,
        warehouseLocation: 'Main Warehouse',
        urgency: 'low-stock' as const,
        status: 'Low Stock' as const
      },
      {
        id: 4,
        itemName: 'Haldiram\'s Namkeen 200g',
        skuCode: 'HN-200G-001',
        currentStock: 0,
        reorderLevel: 40,
        warehouseLocation: 'Main Warehouse',
        urgency: 'out-of-stock' as const,
        status: 'Out of Stock' as const
      }
    ]
  };

  // Incoming Shipments
  const incomingShipments = {
    totalShipments: 15,
    arrivingToday: 3,
    inTransit: 9,
    delayed: 3,
    totalValue: 1250000,
    shipments: [
      {
        id: 1,
        shipmentId: 'PO-00123',
        supplierName: 'Tata Consumer Products',
        expectedDeliveryDate: new Date().toISOString(),
        status: 'arriving_today' as const,
        itemCount: 250,
        totalValue: 125000,
        origin: 'Mumbai',
        trackingNumber: 'TRK-PO-00123',
        priority: 'high' as const
      },
      {
        id: 2,
        shipmentId: 'PO-00124',
        supplierName: 'Amul Dairy',
        expectedDeliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'in_transit' as const,
        itemCount: 180,
        totalValue: 95000,
        origin: 'Ahmedabad',
        trackingNumber: 'TRK-PO-00124',
        priority: 'medium' as const
      },
      {
        id: 3,
        shipmentId: 'PO-00125',
        supplierName: 'Parle Products',
        expectedDeliveryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'delayed' as const,
        itemCount: 320,
        totalValue: 185000,
        origin: 'Mumbai',
        trackingNumber: 'TRK-PO-00125',
        priority: 'high' as const
      }
    ]
  };

  // Recent Transactions
  const recentTransactions = {
    totalTransactions: 1245,
    todayTransactions: 45,
    totalAmount: 2450000,
    transactions: [
      {
        id: 1,
        type: 'sale' as const,
        description: 'Sales Invoice #INV-2024-001',
        amount: 125000,
        customerOrVendor: 'Sharma Trading Co.',
        date: new Date().toISOString(),
        status: 'completed' as const,
        invoiceNumber: 'INV-2024-001',
        paymentMethod: 'UPI'
      },
      {
        id: 2,
        type: 'purchase' as const,
        description: 'Purchase Bill #PB-2024-045',
        amount: 85000,
        customerOrVendor: 'Tata Consumer Products',
        date: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        status: 'completed' as const,
        invoiceNumber: 'PB-2024-045',
        paymentMethod: 'NEFT'
      },
      {
        id: 3,
        type: 'payment_received' as const,
        description: 'Payment Received',
        amount: 95000,
        customerOrVendor: 'Gujarat Distributors',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        status: 'completed' as const,
        paymentMethod: 'Cash'
      },
      {
        id: 4,
        type: 'sale' as const,
        description: 'Sales Invoice #INV-2024-002',
        amount: 145000,
        customerOrVendor: 'Kumar FMCG',
        date: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        status: 'pending' as const,
        invoiceNumber: 'INV-2024-002',
        paymentMethod: 'Credit'
      }
    ]
  };

  // User Growth Data (last 6 months)
  const userGrowthData = [
    { month: 'Jan', users: 8500 },
    { month: 'Feb', users: 9200 },
    { month: 'Mar', users: 10100 },
    { month: 'Apr', users: 11000 },
    { month: 'May', users: 11800 },
    { month: 'Jun', users: 12450 }
  ];

  // Product Categories Data
  const productCategoryData = [
    { name: 'FMCG', value: 1250, color: '#ff3f54' },
    { name: 'Dairy', value: 850, color: '#0ea5e9' },
    { name: 'Beverages', value: 650, color: '#22c55e' },
    { name: 'Snacks', value: 450, color: '#8b5cf6' },
    { name: 'Personal Care', value: 250, color: '#eab308' }
  ];

  return {
    financialData,
    statsData,
    warehouseStats,
    lowStockAlerts,
    incomingShipments,
    recentTransactions,
    userGrowthData,
    productCategoryData
  };
};

// Format currency helper
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Format number helper
export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-IN').format(value);
};


