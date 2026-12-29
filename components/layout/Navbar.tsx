"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { GraduationCap, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

const navLinks = [
  { href: '/classes', label: 'Classes' },
  { href: '/teachers', label: 'Teachers' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const { isAuthenticated, isLoading } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-8 ${isHome ? 'border-b border-slate-100 bg-white/80 backdrop-blur-xl' : ''}`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="w-9 h-9 rounded-xl premium-gradient flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-shadow">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span className={`text-xl font-bold tracking-tight ${isHome ? 'text-slate-950' : 'text-white'}`}>Sipsawiya</span>
      </Link>

      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? isHome ? 'bg-blue-50 text-blue-800' : 'text-white bg-white/10'
                  : isHome ? 'text-slate-600 hover:bg-slate-50 hover:text-blue-800' : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </div>

      {/* Desktop Auth Buttons */}
      <div className="hidden md:flex items-center gap-3">
        {isLoading ? (
          <div className="w-24 h-10 rounded-full bg-white/5 animate-pulse" />
        ) : isAuthenticated ? (
          <Link
            href="/dashboard"
            className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-bold hover:bg-blue-500 transition-all shadow-md shadow-blue-600/20 hover:shadow-blue-600/40"
          >
            Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className={`px-4 py-2 text-sm font-medium transition-colors ${isHome ? 'text-slate-600 hover:text-blue-800' : 'text-white/70 hover:text-white'}`}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 premium-gradient text-white rounded-full text-sm font-bold hover:scale-105 transition-all shadow-md shadow-blue-600/20"
            >
              Get Started
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className={`rounded-lg p-2 transition-colors md:hidden ${isHome ? 'text-slate-700 hover:bg-slate-100' : 'text-white/70 hover:bg-white/5'}`}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`absolute left-0 right-0 top-full z-50 mx-4 mt-2 rounded-2xl border p-4 md:hidden ${isHome ? 'border-slate-200 bg-white shadow-xl' : 'glass border-white/10'}`}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? isHome ? 'bg-blue-50 text-blue-800' : 'text-white bg-white/10'
                        : isHome ? 'text-slate-600 hover:bg-slate-50 hover:text-blue-800' : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}

              <div className={`mt-2 flex flex-col gap-2 border-t pt-3 ${isHome ? 'border-slate-200' : 'border-white/10'}`}>
                {isAuthenticated ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold text-center hover:bg-blue-500 transition-all"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 text-center text-sm font-medium transition-colors ${isHome ? 'text-slate-600 hover:text-blue-800' : 'text-white/70 hover:text-white'}`}
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 premium-gradient text-white rounded-xl text-sm font-bold text-center"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
