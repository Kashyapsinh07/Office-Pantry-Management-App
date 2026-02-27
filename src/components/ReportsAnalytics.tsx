import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, Download, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useApp } from './AppProvider';

interface ReportsAnalyticsProps {}

export function ReportsAnalytics({}: ReportsAnalyticsProps) {
  const { goBack } = useApp();
  const dailyData = [
    { day: 'Mon', tea: 12, coffee: 18, biscuits: 24 },
    { day: 'Tue', tea: 15, coffee: 22, biscuits: 18 },
    { day: 'Wed', tea: 10, coffee: 25, biscuits: 30 },
    { day: 'Thu', tea: 18, coffee: 20, biscuits: 22 },
    { day: 'Fri', tea: 14, coffee: 28, biscuits: 26 },
    { day: 'Sat', tea: 8, coffee: 15, biscuits: 12 },
    { day: 'Sun', tea: 6, coffee: 12, biscuits: 8 }
  ];

  const itemDistribution = [
    { name: 'Coffee', value: 45, color: '#8B5CF6' },
    { name: 'Tea', value: 30, color: '#06B6D4' },
    { name: 'Biscuits', value: 25, color: '#10B981' }
  ];

  const monthlyTrend = [
    { month: 'Jan', total: 420 },
    { month: 'Feb', total: 380 },
    { month: 'Mar', total: 450 },
    { month: 'Apr', total: 520 },
    { month: 'May', total: 480 },
    { month: 'Jun', total: 560 }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              onClick={goBack}
              size="sm"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-white">Reports & Analytics</h1>
              <p className="text-white/70">Consumption insights</p>
            </div>
          </div>
          <Button
            size="sm"
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white"
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
            <div className="p-4 text-center">
              <div className="text-white/70 text-sm">Weekly Total</div>
              <div className="text-white text-xl mt-1">1,284</div>
              <div className="text-green-400 text-xs mt-1 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </div>
            </div>
          </Card>
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
            <div className="p-4 text-center">
              <div className="text-white/70 text-sm">Daily Average</div>
              <div className="text-white text-xl mt-1">183</div>
              <div className="text-blue-400 text-xs mt-1">items/day</div>
            </div>
          </Card>
        </div>

        {/* Daily Consumption Chart */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Daily Consumption</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Bar dataKey="tea" fill="#06B6D4" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="coffee" fill="#8B5CF6" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="biscuits" fill="#10B981" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-cyan-500 rounded"></div>
                <span className="text-white/70 text-sm">Tea</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span className="text-white/70 text-sm">Coffee</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-white/70 text-sm">Biscuits</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Item Distribution */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Item Distribution</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={itemDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {itemDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {itemDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                    <span className="text-white/90 text-sm">{item.name}</span>
                  </div>
                  <span className="text-white/70 text-sm">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Monthly Trend */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Monthly Trend</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Line 
                    type="monotone" 
                    dataKey="total" 
                    stroke="#06B6D4" 
                    strokeWidth={3}
                    dot={{ fill: '#06B6D4', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Summary Stats */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4">Summary Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/70">Most consumed item</span>
                <span className="text-white">Coffee (45%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Peak consumption day</span>
                <span className="text-white">Friday</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Average daily coffee</span>
                <span className="text-white">20 cups</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Cost savings this month</span>
                <span className="text-green-400">$234.50</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}