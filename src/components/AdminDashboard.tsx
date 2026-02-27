import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Coffee, 
  Cake, 
  Soup, 
  Home, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  Bell,
  Calendar
} from 'lucide-react';
import { useApp } from './AppProvider';

interface AdminDashboardProps {}

export function AdminDashboard({}: AdminDashboardProps) {
  const { navigateToScreen, handleLogout, state } = useApp();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      title: "Today's Consumption",
      value: "47",
      unit: "items",
      icon: <Coffee className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      trend: "+12%",
      isPositive: true,
      subtitle: "vs yesterday"
    },
    {
      title: "Monthly Usage",
      value: "1,284",
      unit: "items",
      icon: <Soup className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      trend: "+8%",
      isPositive: true,
      subtitle: "vs last month"
    },
    {
      title: "Active Users",
      value: "24",
      unit: "people",
      icon: <Users className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-500",
      trend: "+3",
      isPositive: true,
      subtitle: "this week"
    },
    {
      title: "Cost Savings",
      value: "$2,340",
      unit: "saved",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-amber-500 to-orange-500",
      trend: "+15%",
      isPositive: true,
      subtitle: "this month"
    }
  ];

  const quickActions = [
    { 
      label: "Add Consumption", 
      action: () => navigateToScreen('add-log'), 
      icon: <Plus className="w-5 h-5" />,
      color: "from-green-500 to-emerald-500"
    },
    { 
      label: "View Reports", 
      action: () => navigateToScreen('reports'), 
      icon: <BarChart3 className="w-5 h-5" />,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <div className="min-h-screen p-4 pb-24">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex-1">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center">
                <span className="text-white text-lg font-semibold">
                  {state.user?.name?.charAt(0) || 'A'}
                </span>
              </div>
              <div>
                <h1 className="text-white text-xl font-semibold">
                  Welcome back, {state.user?.name?.split(' ')[0] || 'Admin'}
                </h1>
                <div className="flex items-center space-x-2 text-white/60 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span>•</span>
                  <span>{currentTime.toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant="outline"
              className="bg-white/5 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 relative"
            >
              <Bell className="w-4 h-4" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  {notifications}
                </span>
              )}
            </Button>
            <Button
              onClick={handleLogout}
              size="sm"
              variant="outline"
              className="bg-white/5 backdrop-blur-sm border-white/20 text-white hover:bg-red-500/20 hover:border-red-400/30"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl hover:bg-white/10 transition-all duration-300">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                      {stat.icon}
                    </div>
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                      stat.isPositive 
                        ? 'bg-green-400/20 text-green-300' 
                        : 'bg-red-400/20 text-red-300'
                    }`}>
                      {stat.isPositive ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>{stat.trend}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs mb-1">{stat.title}</p>
                    <div className="flex items-baseline space-x-1">
                      <p className="text-white text-lg font-semibold">{stat.value}</p>
                      <p className="text-white/50 text-xs">{stat.unit}</p>
                    </div>
                    <p className="text-white/40 text-xs mt-1">{stat.subtitle}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl">
            <div className="p-6">
              <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={action.action}
                      className={`w-full justify-start h-14 bg-gradient-to-r ${action.color}/20 hover:${action.color}/30 border border-white/10 text-white transition-all duration-300 group`}
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color} mr-3 group-hover:scale-110 transition-transform duration-300`}>
                        {action.icon}
                      </div>
                      <span className="font-medium">{action.label}</span>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Recent Activity</h3>
                <Badge variant="secondary" className="bg-white/10 text-white/70 border-white/20">
                  Live
                </Badge>
              </div>
              <div className="space-y-4">
                {[
                  { item: "Coffee", amount: "5 cups", time: "2 min ago", color: "bg-amber-400", user: "John D." },
                  { item: "Tea", amount: "3 cups", time: "15 min ago", color: "bg-green-400", user: "Sarah M." },
                  { item: "Biscuits", amount: "8 pieces", time: "1 hour ago", color: "bg-purple-400", user: "Mike R." },
                  { item: "Coffee", amount: "2 cups", time: "2 hours ago", color: "bg-blue-400", user: "Anna K." }
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${activity.color} rounded-full shadow-lg`}></div>
                      <div>
                        <span className="text-white/90 text-sm font-medium">
                          {activity.item} - {activity.amount}
                        </span>
                        <p className="text-white/50 text-xs">by {activity.user}</p>
                      </div>
                    </div>
                    <span className="text-white/50 text-xs">{activity.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="fixed bottom-0 left-0 right-0 bg-white/5 backdrop-blur-2xl border-t border-white/10"
      >
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex justify-around">
            {[
              { icon: Home, label: "Home", active: true, action: () => {} },
              { icon: Plus, label: "Add Log", active: false, action: () => navigateToScreen('add-log') },
              { icon: BarChart3, label: "Reports", active: false, action: () => navigateToScreen('reports') },
              { icon: Settings, label: "Settings", active: false, action: () => {} }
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
                      layoutId="activeTab"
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
  );
}