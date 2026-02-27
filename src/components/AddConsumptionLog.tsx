import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Calendar, Save, Coffee, Soup, Cake, Clock, User, Check } from 'lucide-react';
import { useApp } from './AppProvider';

interface AddConsumptionLogProps {}

export function AddConsumptionLog({}: AddConsumptionLogProps) {
  const { goBack, state } = useApp();
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false }).substring(0, 5));
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const items = [
    { 
      value: 'tea', 
      label: 'Premium Tea', 
      icon: <Soup className="w-4 h-4" />,
      color: 'from-green-500 to-emerald-500',
      unit: 'cups'
    },
    { 
      value: 'coffee', 
      label: 'Arabica Coffee', 
      icon: <Coffee className="w-4 h-4" />,
      color: 'from-amber-500 to-orange-500',
      unit: 'cups'
    },
    { 
      value: 'biscuits', 
      label: 'Assorted Biscuits', 
      icon: <Cake className="w-4 h-4" />,
      color: 'from-purple-500 to-pink-500',
      unit: 'pieces'
    }
  ];

  const selectedItemData = items.find(item => item.value === selectedItem);

  const handleSave = async () => {
    if (selectedItem && quantity && date && time) {
      setIsSubmitting(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitting(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        goBack();
      }, 2000);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-white text-xl font-semibold mb-2">Log Saved Successfully!</h2>
          <p className="text-white/70">Consumption data has been recorded</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-3"
        >
          <Button
            onClick={goBack}
            size="sm"
            variant="outline"
            className="bg-white/5 backdrop-blur-sm border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-white text-xl font-semibold">Add Consumption Log</h1>
            <div className="flex items-center space-x-2 text-white/60 text-sm">
              <User className="w-4 h-4" />
              <span>{state.user?.name}</span>
              <span>•</span>
              <Clock className="w-4 h-4" />
              <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </motion.div>

        {/* Item Selection Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <Label className="text-white font-medium">Select Item to Log</Label>
          <div className="grid grid-cols-1 gap-3">
            {items.map((item, index) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedItem === item.value
                      ? 'bg-white/15 backdrop-blur-xl border-white/30 shadow-xl'
                      : 'bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedItem(item.value)}
                >
                  <div className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-medium">{item.label}</h3>
                        <p className="text-white/60 text-sm">Per {item.unit}</p>
                      </div>
                      {selectedItem === item.value && (
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Form Card */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl">
              <div className="p-6 space-y-6">

                {/* Selected Item Display */}
                <div className="flex items-center space-x-3 p-4 bg-white/10 rounded-xl">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${selectedItemData?.color}`}>
                    {selectedItemData?.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{selectedItemData?.label}</h4>
                    <p className="text-white/60 text-sm">Recording consumption</p>
                  </div>
                </div>

                {/* Quantity Input */}
                <div className="space-y-3">
                  <Label className="text-white font-medium">Quantity</Label>
                  <div className="flex items-center space-x-3">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setQuantity(Math.max(1, parseInt(quantity) - 1).toString())}
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="bg-white/10 backdrop-blur-sm border-white/20 text-white text-center"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setQuantity((parseInt(quantity) + 1).toString())}
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      +
                    </Button>
                    <span className="text-white/60 text-sm">{selectedItemData?.unit}</span>
                  </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Date</Label>
                    <div className="relative">
                      <Input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="bg-white/10 backdrop-blur-sm border-white/20 text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Time</Label>
                    <Input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="bg-white/10 backdrop-blur-sm border-white/20 text-white"
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label className="text-white font-medium">Notes (Optional)</Label>
                  <textarea
                    placeholder="Add context or additional details..."
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 resize-none transition-all duration-300"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Action Buttons */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-3"
          >
            <Button
              onClick={handleSave}
              disabled={!selectedItem || !quantity || !date || !time || isSubmitting}
              className="w-full h-14 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white border-0 shadow-xl shadow-green-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Saving Log...</span>
                </div>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Consumption Log
                </>
              )}
            </Button>
            
            <Button
              onClick={goBack}
              variant="outline"
              disabled={isSubmitting}
              className="w-full h-12 bg-white/5 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 disabled:opacity-50"
            >
              Cancel
            </Button>
          </motion.div>
        )}

        {/* Recent Entries Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Recent Entries</h3>
                <Badge variant="secondary" className="bg-white/10 text-white/70 border-white/20">
                  Last 24h
                </Badge>
              </div>
              <div className="space-y-3">
                {[
                  { item: "Coffee", amount: "5 cups", time: "Today 10:30 AM", user: "You", color: "bg-amber-400" },
                  { item: "Tea", amount: "3 cups", time: "Today 9:15 AM", user: "Sarah M.", color: "bg-green-400" },
                  { item: "Biscuits", amount: "12 pieces", time: "Yesterday 4:45 PM", user: "Mike R.", color: "bg-purple-400" }
                ].map((entry, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${entry.color} rounded-full`}></div>
                      <div>
                        <span className="text-white/90 text-sm font-medium">
                          {entry.item} - {entry.amount}
                        </span>
                        <p className="text-white/50 text-xs">by {entry.user}</p>
                      </div>
                    </div>
                    <span className="text-white/50 text-xs">{entry.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}