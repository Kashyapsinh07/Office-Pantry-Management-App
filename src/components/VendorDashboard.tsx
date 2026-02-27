import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { TrendingUp, DollarSign, Package, FileText, LogOut, Edit } from 'lucide-react';
import { useApp } from './AppProvider';

interface VendorDashboardProps {}

export function VendorDashboard({}: VendorDashboardProps) {
  const { navigateToScreen, handleLogout } = useApp();
  const [editingPrice, setEditingPrice] = useState<string | null>(null);
  const [prices, setPrices] = useState({
    tea: 2.50,
    coffee: 3.00,
    biscuits: 1.75
  });

  const salesData = [
    { month: 'Jan', revenue: 1200 },
    { month: 'Feb', revenue: 1350 },
    { month: 'Mar', revenue: 1180 },
    { month: 'Apr', revenue: 1420 },
    { month: 'May', revenue: 1650 },
    { month: 'Jun', revenue: 1580 }
  ];

  const products = [
    { 
      id: 'tea', 
      name: 'Premium Tea', 
      price: prices.tea, 
      sales: 245, 
      color: 'from-green-500 to-teal-500' 
    },
    { 
      id: 'coffee', 
      name: 'Arabica Coffee', 
      price: prices.coffee, 
      sales: 320, 
      color: 'from-amber-500 to-orange-500' 
    },
    { 
      id: 'biscuits', 
      name: 'Assorted Biscuits', 
      price: prices.biscuits, 
      sales: 180, 
      color: 'from-purple-500 to-pink-500' 
    }
  ];

  const handlePriceUpdate = (productId: string, newPrice: number) => {
    setPrices(prev => ({
      ...prev,
      [productId]: newPrice
    }));
    setEditingPrice(null);
  };

  const totalRevenue = salesData[salesData.length - 1].revenue;
  const previousRevenue = salesData[salesData.length - 2].revenue;
  const revenueGrowth = ((totalRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-white text-xl font-semibold">Vendor Dashboard</h1>
            <p className="text-white/70">Manage pricing & track sales</p>
          </div>
          <Button
            onClick={handleLogout}
            size="sm"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Revenue Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3"
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
            <div className="p-4">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-400" />
                <span className="text-white/70 text-sm">Monthly Revenue</span>
              </div>
              <div className="text-white text-xl">${totalRevenue}</div>
              <div className="text-green-400 text-xs mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +{revenueGrowth}%
              </div>
            </div>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
            <div className="p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Package className="w-5 h-5 text-blue-400" />
                <span className="text-white/70 text-sm">Total Sales</span>
              </div>
              <div className="text-white text-xl">745</div>
              <div className="text-blue-400 text-xs mt-1">items sold</div>
            </div>
          </Card>
        </motion.div>

        {/* Product Pricing Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h3 className="text-white font-semibold">Product Pricing</h3>
          {products.map((product) => (
            <Card key={product.id} className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-white">{product.name}</h4>
                    <p className="text-white/60 text-sm">{product.sales} units sold this month</p>
                  </div>
                  <div className={`p-3 rounded-full bg-gradient-to-r ${product.color}`}>
                    <Package className="w-5 h-5 text-white" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Label className="text-white">Price:</Label>
                    {editingPrice === product.id ? (
                      <div className="flex items-center space-x-2">
                        <Input
                          type="number"
                          step="0.01"
                          defaultValue={product.price}
                          className="w-20 h-8 bg-white/10 border-white/30 text-white text-sm"
                          onBlur={(e) => handlePriceUpdate(product.id, parseFloat(e.target.value))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handlePriceUpdate(product.id, parseFloat(e.currentTarget.value));
                            }
                          }}
                          autoFocus
                        />
                        <span className="text-white">$</span>
                      </div>
                    ) : (
                      <span className="text-white">${product.price.toFixed(2)}</span>
                    )}
                  </div>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingPrice(editingPrice === product.id ? null : product.id)}
                    className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>

        {/* Sales Trend Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Monthly Sales Trend</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button
                onClick={() => navigateToScreen('invoice')}
                className="w-full justify-start h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 border border-white/20 text-white"
              >
                <FileText className="w-5 h-5 mr-3" />
                Generate Invoice
              </Button>
              
              <Button
                className="w-full justify-start h-12 bg-gradient-to-r from-green-500/20 to-teal-500/20 hover:from-green-500/30 hover:to-teal-500/30 border border-white/20 text-white"
              >
                <TrendingUp className="w-5 h-5 mr-3" />
                View Detailed Analytics
              </Button>
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Performance Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Performance Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/70">Best selling product</span>
                <span className="text-white">Arabica Coffee</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Average order value</span>
                <span className="text-white">$12.45</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Customer satisfaction</span>
                <span className="text-green-400">4.8/5.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Profit margin</span>
                <span className="text-green-400">34.2%</span>
              </div>
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Bottom Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="fixed bottom-0 left-0 right-0 bg-white/5 backdrop-blur-2xl border-t border-white/10"
        >
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex justify-around">
              {[
                { icon: Package, label: "Products", active: true, action: () => {} },
                { icon: FileText, label: "Invoice", active: false, action: () => navigateToScreen('invoice') },
                { icon: TrendingUp, label: "Analytics", active: false, action: () => {} },
                { icon: DollarSign, label: "Revenue", active: false, action: () => {} }
              ].map((nav, index) => (
                <motion.div
                  key={index}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={nav.action}
                    className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                      nav.active 
                        ? 'text-white bg-white/10' 
                        : 'text-white/60 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <nav.icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{nav.label}</span>
                    {nav.active && (
                      <motion.div
                        layoutId="vendorActiveTab"
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                      />
                    )}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}