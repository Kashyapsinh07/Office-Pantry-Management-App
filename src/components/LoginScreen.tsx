import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, Building2, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useApp } from './AppProvider';

interface LoginScreenProps {}

export function LoginScreen({}: LoginScreenProps) {
  const { handleLogin, state } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'vendor' | null>('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [isFormValid, setIsFormValid] = useState(true);

  const handleSubmit = async () => {
    if (selectedRole && email && password) {
      await handleLogin({
        email,
        role: selectedRole,
        name: selectedRole === 'admin' ? 'Administrator' : 'Vendor Partner'
      });
    } else {
      setIsFormValid(false);
      setTimeout(() => setIsFormValid(true), 3000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple-400/20 rounded-full"
        />
        <motion.div
          animate={{ y: [20, -20, 20], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-6 h-6 bg-blue-400/20 rounded-full"
        />
        <motion.div
          animate={{ y: [-10, 30, -10], x: [-10, 10, -10] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-teal-400/20 rounded-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <Card className={`bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl transition-all duration-300 ${
          !isFormValid ? 'ring-2 ring-red-400/50 animate-pulse' : ''
        }`}>
          <div className="p-8 space-y-8">
            {/* Logo Section */}
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-center"
            >
              <div className="relative inline-block">
                <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-purple-500 via-blue-500 to-teal-400 p-1 shadow-2xl">
                  <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-70"
                />
              </div>
              <h1 className="text-white mb-3 text-2xl font-semibold tracking-tight">PantryTrack Pro</h1>
              <p className="text-white/60 text-sm">Enterprise Consumption Analytics</p>
            </motion.div>

            {/* Role Selection */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-4"
            >
              <Label className="text-white/90 text-sm font-medium">Access Level</Label>
              <div className="grid grid-cols-2 gap-4">
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    variant={selectedRole === 'admin' ? 'default' : 'outline'}
                    className={`w-full h-20 flex flex-col items-center justify-center space-y-2 transition-all duration-300 ${
                      selectedRole === 'admin'
                        ? 'bg-gradient-to-br from-purple-500 to-blue-600 text-white border-0 shadow-lg shadow-purple-500/25'
                        : 'bg-white/5 backdrop-blur-sm border-white/20 text-white/80 hover:bg-white/10 hover:border-white/40'
                    }`}
                    onClick={() => setSelectedRole('admin')}
                  >
                    <Shield className="w-6 h-6" />
                    <span className="text-sm font-medium">Administrator</span>
                  </Button>
                </motion.div>
                <motion.div whileTap={{ scale: 0.98 }}>
                  <Button
                    variant={selectedRole === 'vendor' ? 'default' : 'outline'}
                    className={`w-full h-20 flex flex-col items-center justify-center space-y-2 transition-all duration-300 ${
                      selectedRole === 'vendor'
                        ? 'bg-gradient-to-br from-teal-500 to-cyan-600 text-white border-0 shadow-lg shadow-teal-500/25'
                        : 'bg-white/5 backdrop-blur-sm border-white/20 text-white/80 hover:bg-white/10 hover:border-white/40'
                    }`}
                    onClick={() => setSelectedRole('vendor')}
                  >
                    <Building2 className="w-6 h-6" />
                    <span className="text-sm font-medium">Vendor Partner</span>
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Login Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/90 text-sm font-medium">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@pantrytrack.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-white/5 backdrop-blur-sm border-white/20 text-white placeholder:text-white/40 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white/90 text-sm font-medium">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-white/5 backdrop-blur-sm border-white/20 text-white placeholder:text-white/40 focus:border-white/40 focus:ring-2 focus:ring-white/20 transition-all duration-300 pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 text-white/60 hover:text-white/90 hover:bg-white/10"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Login Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                onClick={handleSubmit}
                disabled={!selectedRole || !email || !password || state.isLoading}
                className="w-full h-14 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-500 hover:from-purple-700 hover:via-blue-700 hover:to-teal-600 text-white border-0 shadow-xl shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-medium"
              >
                {state.isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </div>
                ) : (
                  'Access Dashboard'
                )}
              </Button>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-center space-y-3"
            >
              <div className="flex items-center space-x-2 justify-center">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <p className="text-white/50 text-xs">Secure Enterprise Access</p>
              </div>
              <p className="text-white/40 text-xs">
                Powered by advanced consumption analytics
              </p>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}