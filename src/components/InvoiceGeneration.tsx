import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Download, Plus, Trash2, Calculator } from 'lucide-react';
import { useApp } from './AppProvider';

interface InvoiceGenerationProps {}

interface InvoiceItem {
  id: string;
  item: string;
  quantity: number;
  price: number;
  total: number;
}

export function InvoiceGeneration({}: InvoiceGenerationProps) {
  const { goBack } = useApp();
  const [invoiceNumber] = useState(`INV-${Date.now().toString().slice(-6)}`);
  const [invoiceDate] = useState(new Date().toLocaleDateString());
  const [customerName, setCustomerName] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', item: 'coffee', quantity: 10, price: 3.00, total: 30.00 }
  ]);

  const availableItems = [
    { value: 'tea', label: 'Premium Tea', price: 2.50 },
    { value: 'coffee', label: 'Arabica Coffee', price: 3.00 },
    { value: 'biscuits', label: 'Assorted Biscuits', price: 1.75 }
  ];

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      item: '',
      quantity: 1,
      price: 0,
      total: 0
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        if (field === 'item') {
          const selectedItem = availableItems.find(ai => ai.value === value);
          if (selectedItem) {
            updatedItem.price = selectedItem.price;
            updatedItem.total = updatedItem.quantity * selectedItem.price;
          }
        } else if (field === 'quantity' || field === 'price') {
          updatedItem.total = updatedItem.quantity * updatedItem.price;
        }
        
        return updatedItem;
      }
      return item;
    }));
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const generatePDF = () => {
    alert('Invoice PDF generated successfully! Download will start shortly.');
  };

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
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-white text-xl font-semibold">Generate Invoice</h1>
            <p className="text-white/70">Create billing document</p>
          </div>
        </motion.div>

        {/* Invoice Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-white text-xl">INVOICE</h2>
                <p className="text-white/70">PantryTrack Pro</p>
              </div>
              <div className="text-right">
                <p className="text-white/70 text-sm">Invoice #</p>
                <p className="text-white">{invoiceNumber}</p>
                <p className="text-white/70 text-sm mt-2">Date</p>
                <p className="text-white">{invoiceDate}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-white">Customer Name</Label>
              <Input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white placeholder:text-white/50"
              />
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Invoice Items */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white">Invoice Items</h3>
              <Button
                onClick={addItem}
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="space-y-3 p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-white/70 text-sm">Item {index + 1}</span>
                    {items.length > 1 && (
                      <Button
                        onClick={() => removeItem(item.id)}
                        size="sm"
                        variant="outline"
                        className="bg-red-500/20 border-red-500/30 text-red-300 hover:bg-red-500/30"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label className="text-white text-sm">Product</Label>
                      <Select 
                        value={item.item} 
                        onValueChange={(value) => updateItem(item.id, 'item', value)}
                      >
                        <SelectTrigger className="bg-white/10 border-white/30 text-white">
                          <SelectValue placeholder="Select item" />
                        </SelectTrigger>
                        <SelectContent className="bg-white/90 backdrop-blur-lg">
                          {availableItems.map((ai) => (
                            <SelectItem key={ai.value} value={ai.value}>
                              {ai.label} - ${ai.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-white text-sm">Quantity</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                          className="bg-white/10 border-white/30 text-white"
                        />
                      </div>
                      <div>
                        <Label className="text-white text-sm">Price</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={item.price}
                          onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                          className="bg-white/10 border-white/30 text-white"
                        />
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-white/70 text-sm">Total: </span>
                      <span className="text-white">${item.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Invoice Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-xl">
          <div className="p-6">
            <h3 className="text-white mb-4 flex items-center">
              <Calculator className="w-5 h-5 mr-2" />
              Invoice Summary
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/70">Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Tax (10%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-white/20 pt-3">
                <div className="flex justify-between">
                  <span className="text-white">Total Amount</span>
                  <span className="text-white text-xl">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <Button
            onClick={generatePDF}
            disabled={!customerName || items.some(item => !item.item)}
            className="w-full h-12 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white border-0 shadow-lg disabled:opacity-50"
          >
            <Download className="w-4 h-4 mr-2" />
            Download as PDF
          </Button>
          
          <Button
            onClick={goBack}
            variant="outline"
            className="w-full h-12 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            Back to Dashboard
          </Button>
        </motion.div>

        {/* Invoice Preview Note */}
        <Card className="bg-white/5 backdrop-blur-lg border-white/10">
          <div className="p-4">
            <p className="text-white/60 text-sm text-center">
              Invoice will be generated in PDF format with company letterhead and digital signature
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}