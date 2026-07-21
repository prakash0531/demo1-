'use client'

import { motion } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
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

export default function TeacherLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [useOTP, setUseOTP] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-background to-orange-50 dark:from-background dark:via-background dark:to-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-300/20 dark:bg-amber-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-300/20 dark:bg-orange-600/10 rounded-full blur-3xl animate-pulse" />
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
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-white">👨‍🏫</span>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-foreground mb-2">Faculty Portal</h1>
          <p className="text-muted-foreground">Sign in to your faculty account</p>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          variants={itemVariants}
          className="backdrop-blur-md bg-white/80 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <div className="space-y-6">
            {/* Email/OTP Toggle */}
            <motion.div variants={itemVariants} className="flex gap-2 bg-secondary/30 dark:bg-secondary/50 rounded-lg p-1">
              <button
                onClick={() => setUseOTP(false)}
                className={`flex-1 py-2 rounded-md font-medium transition-all ${
                  !useOTP
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Email
              </button>
              <button
                onClick={() => setUseOTP(true)}
                className={`flex-1 py-2 rounded-md font-medium transition-all ${
                  useOTP
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                OTP
              </button>
            </motion.div>

            {!useOTP ? (
              <>
                {/* Email Input */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Faculty Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="faculty@college.edu"
                      className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg pl-12 pr-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  </div>
                </motion.div>

                {/* Password Input */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg pl-12 pr-12 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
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

                {/* Remember Me & Forgot Password */}
                <motion.div variants={itemVariants} className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-border bg-secondary/50 dark:bg-secondary/30 cursor-pointer"
                    />
                    <span className="text-sm text-muted-foreground">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-amber-600 hover:text-amber-700 transition-colors">
                    Forgot password?
                  </a>
                </motion.div>
              </>
            ) : (
              <>
                {/* OTP Section */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Faculty Email</label>
                  <input
                    type="email"
                    placeholder="Enter your college email"
                    className="w-full bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button variant="outline" className="w-full">
                    Send OTP
                  </Button>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-foreground mb-2">Enter OTP</label>
                  <div className="flex gap-2 justify-between">
                    {[0, 1, 2, 3].map((i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        className="w-12 h-12 bg-secondary/50 dark:bg-secondary/30 border border-border rounded-lg text-center font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                      />
                    ))}
                  </div>
                </motion.div>
              </>
            )}

            {/* Sign In Button */}
            <motion.div variants={itemVariants}>
              <Button
                className="w-full group bg-amber-500 hover:bg-amber-600 text-white"
                size="lg"
              >
                Sign In
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants} className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-background text-muted-foreground">New faculty?</span>
              </div>
            </motion.div>

            {/* Contact IT */}
            <motion.div variants={itemVariants}>
              <p className="text-center text-sm text-muted-foreground">
                Need access?{' '}
                <a href="#" className="text-amber-600 hover:text-amber-700 font-medium transition-colors">
                  Contact IT Support
                </a>
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer Info */}
        <motion.div variants={itemVariants} className="mt-8 text-center text-xs text-muted-foreground">
          <p>Faculty Account - Enterprise Security</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
