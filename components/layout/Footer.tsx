"use client"

import Link from 'next/link'
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react'

const platformLinks = [
  { href: '/classes', label: 'Explore Classes' },
  { href: '/teachers', label: 'Our Teachers' },
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
]

const resourceLinks = [
  { href: '/contact', label: 'Contact Us' },
  { href: '/register', label: 'Get Started' },
  { href: '/login', label: 'Student Login' },
]

export default function Footer({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const light = variant === 'light'
  return (
    <footer className={`relative border-t ${light ? 'border-slate-200' : 'border-white/5'}`}>
      {/* Gradient glow behind footer */}
      <div className={`absolute inset-0 pointer-events-none ${light ? 'bg-gradient-to-t from-blue-100/60 to-transparent' : 'bg-gradient-to-t from-blue-600/5 to-transparent'}`} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl premium-gradient flex items-center justify-center shadow-lg shadow-blue-600/20">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-bold tracking-tight ${light ? 'text-slate-950' : 'text-white'}`}>Sipsawiya</span>
            </Link>
            <p className={`mb-6 text-sm leading-relaxed ${light ? 'text-slate-600' : 'text-white/40'}`}>
              Find classes, meet teachers, and keep your learning organized.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className={`mb-4 text-sm font-bold uppercase tracking-wider ${light ? 'text-slate-900' : 'text-white'}`}>Platform</h3>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`text-sm transition-colors ${light ? 'text-slate-600 hover:text-blue-800' : 'text-white/40 hover:text-white'}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className={`mb-4 text-sm font-bold uppercase tracking-wider ${light ? 'text-slate-900' : 'text-white'}`}>Resources</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`text-sm transition-colors ${light ? 'text-slate-600 hover:text-blue-800' : 'text-white/40 hover:text-white'}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`mb-4 text-sm font-bold uppercase tracking-wider ${light ? 'text-slate-900' : 'text-white'}`}>Contact</h3>
            <ul className="space-y-3">
              <li className={`flex items-center gap-3 text-sm ${light ? 'text-slate-600' : 'text-white/40'}`}>
                <Mail className="w-4 h-4 text-blue-400/60 flex-shrink-0" />
                <span>info@sipsawiya.com</span>
              </li>
              <li className={`flex items-center gap-3 text-sm ${light ? 'text-slate-600' : 'text-white/40'}`}>
                <Phone className="w-4 h-4 text-blue-400/60 flex-shrink-0" />
                <span>+94 11 234 5678</span>
              </li>
              <li className={`flex items-start gap-3 text-sm ${light ? 'text-slate-600' : 'text-white/40'}`}>
                <MapPin className="w-4 h-4 text-blue-400/60 flex-shrink-0 mt-0.5" />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row ${light ? 'border-slate-200' : 'border-white/5'}`}>
          <p className={`text-xs ${light ? 'text-slate-500' : 'text-white/30'}`}>
            &copy; {new Date().getFullYear()} Sipsawiya. Learning, made easier to find.
          </p>
        </div>
      </div>
    </footer>
  )
}
