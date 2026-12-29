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

  const isLinkActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      aria-label="Main navigation"
      className={`relative z-50 flex max-w-7xl items-center justify-between ${
        isHome
          ? 'mx-4 mt-3 rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 shadow-[0_12px_35px_-22px_rgba(15,23,42,0.28)] backdrop-blur-xl sm:mx-6 sm:px-5 md:mx-auto md:mt-5 md:w-[calc(100%_-_3rem)] md:rounded-full md:px-7'
          : 'mx-auto px-6 py-5 md:px-8'
      }`}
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
          const isActive = isLinkActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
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
          <div className={`h-10 w-24 animate-pulse rounded-full ${isHome ? 'bg-slate-100' : 'bg-white/5'}`} />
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
        className={`rounded-lg p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 md:hidden ${isHome ? 'text-slate-700 hover:bg-slate-100' : 'text-white/70 hover:bg-white/5'}`}
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-controls="mobile-navigation"
        aria-expanded={mobileOpen}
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
            id="mobile-navigation"
            className={`absolute left-0 right-0 top-full z-50 mx-2 mt-2 rounded-2xl border p-4 md:hidden ${isHome ? 'border-slate-200 bg-white shadow-xl' : 'glass border-white/10'}`}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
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
