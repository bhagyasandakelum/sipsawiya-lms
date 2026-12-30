"use client"

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, Award, BookOpen, GraduationCap,
  Sparkles, Users, BookMarked, Search, UserRoundCheck
} from 'lucide-react'
import { motion, useInView, type Variants } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import api from '@/lib/api'

type Stats = {
  totalStudents: number
  totalTeachers: number
  totalClasses: number
  totalEnrollments: number
}

type FeaturedTeacher = {
  id: string
  name: string
  profilePicture?: string
  qualification?: string
  specialization?: string
  classCount?: number
  totalStudents?: number
}

type FeaturedClass = {
  id: string
  name: string
  category?: string
  thumbnail?: string
  enrollmentCount?: number
  teacher?: { name?: string }
}

function AnimatedCounter({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!isInView) return
    const duration = 1600
    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const progress = Math.min((Date.now() - startedAt) / duration, 1)
      setCount(Math.floor(end * (1 - Math.pow(1 - progress, 3))))
      if (progress === 1) window.clearInterval(timer)
    }, 24)
    return () => window.clearInterval(timer)
  }, [isInView, end])

  return (
    <div ref={ref} className="text-center">
      <div className="mb-2 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
        {count.toLocaleString()}
      </div>
      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-sm">{label}</div>
    </div>
  )
}

const deliverables = [
  {
    icon: Search,
    title: 'Find a class that fits',
    description: 'Explore subjects and class details so you can choose a next step that matches your goals.',
    iconClass: 'bg-blue-100 text-blue-700',
  },
  {
    icon: UserRoundCheck,
    title: 'Choose your teacher',
    description: 'Get to know educators through their profiles, subjects, and the classes they teach.',
    iconClass: 'bg-indigo-100 text-indigo-700',
  },
  {
    icon: BookMarked,
    title: 'Keep learning organized',
    description: 'Use your account to keep track of classes and the learning materials shared with you.',
    iconClass: 'bg-sky-100 text-sky-700',
  },
]

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

export default function Home() {
  const [featuredClasses, setFeaturedClasses] = useState<FeaturedClass[]>([])
  const [featuredTeachers, setFeaturedTeachers] = useState<FeaturedTeacher[]>([])
  const [stats, setStats] = useState<Stats>({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalEnrollments: 0,
  })

  useEffect(() => {
    const fetchData = async () => {
      const [classRes, teacherRes, statsRes] = await Promise.allSettled([
        api.get('/classes/featured'),
        api.get('/teachers/featured'),
        api.get('/stats/public'),
      ])
      if (classRes.status === 'fulfilled') setFeaturedClasses(classRes.value.data?.data || [])
      if (teacherRes.status === 'fulfilled') setFeaturedTeachers(teacherRes.value.data?.data || [])
      if (statsRes.status === 'fulfilled' && statsRes.value.data?.data) {
        setStats((current) => ({ ...current, ...statsRes.value.data.data }))
      }
    }
    void fetchData()
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <div className="pointer-events-none absolute right-[-12rem] top-[35rem] h-[30rem] w-[30rem] rounded-full bg-sky-100/50 blur-3xl" />
      <Navbar />

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-14 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:gap-8 md:pb-28 md:pt-20">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={reveal} className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-blue-800">
              <Sparkles className="h-4 w-4" />
              Classes and teachers, all in one place
            </motion.div>
            <motion.h1 variants={reveal} className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[4.5rem]">
              Find your class.
              <br />
              <span className="text-blue-700">Move forward.</span>
            </motion.h1>
            <motion.p variants={reveal} className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover classes, get to know your teachers, and keep your learning in one place.
            </motion.p>
            <motion.div variants={reveal} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/classes" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800">
                Explore classes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/register" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50">
                Start learning <ArrowDownRight className="h-4 w-4 text-blue-700" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[34rem] px-3 pb-5 pt-4 sm:px-7"
          >
            <div className="relative aspect-[4/4.1] overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-[0_28px_90px_-38px_rgba(30,64,175,0.3)]">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
                alt="Students learning together in a classroom"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-sm font-semibold">Learning starts with the right class.</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Explore the teaching community</p>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Meet your teachers.</h2>
              </div>
              <Link href="/teachers" className="group inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">Meet all teachers <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </motion.div>
            {featuredTeachers.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {featuredTeachers.slice(0, 3).map((teacher, index) => (
                <motion.div key={teacher.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.45 }}>
                  <Link href={`/teachers/${teacher.id}`} className="group block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
                    <div className="flex items-center gap-4">
                      <div className="h-[4.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-2xl bg-blue-50">
                        {teacher.profilePicture ? <img src={teacher.profilePicture} alt={teacher.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-blue-700"><GraduationCap className="h-8 w-8" /></div>}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold text-slate-900 group-hover:text-blue-700">{teacher.name}</h3>
                        {teacher.qualification && <p className="mt-1 line-clamp-1 text-sm text-slate-500">{teacher.qualification}</p>}
                      </div>
                    </div>
                    {teacher.specialization && <p className="mt-5 line-clamp-2 min-h-10 text-sm leading-6 text-slate-600">{teacher.specialization}</p>}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                      {typeof teacher.classCount === 'number' && <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5 text-blue-600" />{teacher.classCount} classes</span>}
                      {typeof teacher.totalStudents === 'number' && <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-blue-600" />{teacher.totalStudents} learners</span>}
                    </div>
                  </Link>
                </motion.div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/60 px-6 py-8 text-center">
                <p className="font-semibold text-slate-700">Browse teacher profiles and find a subject that matches your goals.</p>
                <Link href="/teachers" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">Explore all teachers <ArrowRight className="h-4 w-4" /></Link>
              </div>
            )}
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">What we deliver</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">A simpler way to get started.</h2>
              <p className="mt-4 leading-7 text-slate-600">The essentials for choosing a class and staying connected to your learning.</p>
            </motion.div>
            <div className="grid gap-5 md:grid-cols-3">
              {deliverables.map((item, index) => (
                <motion.article key={item.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.45 }} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5">
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${item.iconClass}`}><item.icon className="h-6 w-6" /></div>
                  <h3 className="text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {featuredClasses.length > 0 && (
          <section className="border-y border-slate-100 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
              <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Start learning today</p><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Popular classes.</h2></div>
                <Link href="/classes" className="group inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">Browse all classes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {featuredClasses.slice(0, 3).map((cls) => (
                  <Link key={cls.id} href={`/classes/${cls.id}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/5">
                    <div className="relative h-44 overflow-hidden bg-gradient-to-br from-blue-100 to-sky-50">
                      {cls.thumbnail ? <img src={cls.thumbnail} alt={cls.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-blue-300"><BookOpen className="h-12 w-12" /></div>}
                      {cls.category && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-800">{cls.category}</span>}
                    </div>
                    <div className="p-5">
                      <h3 className="line-clamp-1 text-lg font-bold text-slate-900 group-hover:text-blue-700">{cls.name}</h3>
                      {cls.teacher?.name && <p className="mt-2 text-sm text-slate-500">with {cls.teacher.name}</p>}
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                        {typeof cls.enrollmentCount === 'number' && <span>{cls.enrollmentCount} learners</span>}
                        <span className="ml-auto text-blue-700">View class →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {Object.values(stats).some((value) => value > 0) && (
        <section className="bg-blue-50/70">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 md:py-20">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Growing together</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Sipsawiya by the numbers.</h2>
            </motion.div>
            <div className="grid grid-cols-2 gap-y-10 rounded-3xl border border-blue-100 bg-white px-5 py-10 shadow-sm md:grid-cols-4 md:py-12">
              <AnimatedCounter end={stats.totalStudents} label="Students" />
              <AnimatedCounter end={stats.totalTeachers} label="Teachers" />
              <AnimatedCounter end={stats.totalClasses} label="Classes" />
              <AnimatedCounter end={stats.totalEnrollments} label="Enrollments" />
            </div>
          </div>
        </section>
        )}

        <section className="px-6 pb-20 sm:px-8 md:pb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-800 px-7 py-14 text-center text-white sm:px-14 md:py-20">
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[50px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-blue-600/60 blur-3xl" />
            <div className="relative">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10"><Award className="h-6 w-6" /></div>
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Ready to find your next class?</h2>
              <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">Browse available classes or explore teacher profiles to get started.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/register" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-800 transition hover:-translate-y-0.5 hover:bg-blue-50">Create your free account <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/teachers" className="inline-flex items-center justify-center rounded-xl border border-white/25 px-6 py-4 font-bold text-white transition hover:bg-white/10">Find a teacher</Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer variant="light" />
    </div>
  )
}
