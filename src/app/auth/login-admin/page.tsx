'use client'

import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Shield } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [use2FA, setUse2FA] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-background to-pink-50 dark:from-background dark:via-background dark:to-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-300/20 dark:bg-red-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-300/20 dark:bg-pink-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center mx-auto">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Portal</h1>
          <p className="text-muted-foreground">Administrator access only</p>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          variants={itemVariants}
          className="backdrop-blur-md bg-white/80 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <div className="space-y-6">
            {/* Admin Toggle */}
            <motion.div variants={itemVariants} className="flex gap-2 bg-secondary/30 dark:bg-secondary/50 rounded-lg p-1">
              <button
                onClick={() => setUse2FA(false)}
                className={`flex-1 py-2 rounded-md font-medium transition-all ${
                  !use2FA
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Password
              </button>
              <button
                onClick={() => setUse2FA(true)}
                className={`flex-1 py-2 rounded-md font-medium transition-all ${
                  use2FA
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                2FA
              </button>
            </motion.div>

            {!use2FA ? (
              <>
                {/* Email Input */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Admin Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@college.edu"
                      className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg pl-12 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                  </div>
                </motion.div>

                {/* Password Input */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Admin Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg pl-12 pr-12 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </motion.div>
              </>
            ) : (
              <>
                {/* 2FA Section */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Admin Email</label>
                  <input
                    type="email"
                    placeholder="Enter admin email"
                    className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button variant="outline" className="w-full">
                    Send 2FA Code
                  </Button>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">2FA Code</label>
                  <div className="flex gap-2 justify-between">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        className="w-10 h-10 bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg text-center font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                      />
                    ))}
                  </div>
                </motion.div>
              </>
            )}

            {/* Security Warning */}
            <motion.div
              variants={itemVariants}
              className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg p-3"
            >
              <p className="text-xs text-red-800 dark:text-red-200">
                <Shield className="w-3 h-3 inline mr-1" />
                Admin access is logged and monitored for security
              </p>
            </motion.div>

            {/* Sign In Button */}
            <motion.div variants={itemVariants}>
              <Button
                className="w-full group bg-red-500 hover:bg-red-600 text-white"
                size="lg"
              >
                Sign In Securely
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer Info */}
        <motion.div variants={itemVariants} className="mt-8 text-center text-xs text-muted-foreground">
          <p>Restricted Access - Authorized Personnel Only</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
