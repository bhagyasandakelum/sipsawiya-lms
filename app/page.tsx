"use client"

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, Award, BookOpen, Check, ChevronLeft,
  ChevronRight, GraduationCap, Heart, Lightbulb, LockKeyhole, Play,
  Quote, Sparkles, Star, Target, Users, Video, WandSparkles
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

function AnimatedCounter({ end, label, suffix = '' }: { end: number; label: string; suffix?: string }) {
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
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-sm">{label}</div>
    </div>
  )
}

const testimonials = [
  {
    quote: 'The lessons are clear, and I can revisit them whenever I need. I feel much more confident going into my exams.',
    name: 'Kasun Perera',
    role: 'A/L student',
    note: 'More confidence, every week',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43f?auto=format&fit=crop&w=160&q=80',
  },
  {
    quote: 'I finally found a learning routine that works for me. Great teachers and a really welcoming community.',
    name: 'Nadeesha Fernando',
    role: 'O/L student',
    note: 'A routine that works',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  },
  {
    quote: 'The flexibility is a big help. I can learn at my own pace and keep all my class materials in one place.',
    name: 'Tharuka Bandara',
    role: 'University student',
    note: 'Learning at my own pace',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80',
  },
]

const deliverables = [
  {
    icon: Video,
    title: 'Better classrooms',
    description: 'Join well-organized classes, access lessons and materials, and keep learning moving wherever you are.',
    iconClass: 'bg-blue-100 text-blue-700',
  },
  {
    icon: LockKeyhole,
    title: 'Security for learning',
    description: 'Thoughtful account and class tools help students and teachers focus on what matters: learning.',
    iconClass: 'bg-indigo-100 text-indigo-700',
  },
  {
    icon: WandSparkles,
    title: 'Education that fits you',
    description: 'Find the right subject, teacher, and pace for your goals—from school foundations to higher studies.',
    iconClass: 'bg-sky-100 text-sky-700',
  },
]

const learningPaths = [
  { title: 'O/L', label: 'Build a strong foundation', subjects: 'Maths · Science · English' },
  { title: 'A/L', label: 'Get ready for your next step', subjects: 'Physics · Chemistry · Biology' },
  { title: 'Scholarship', label: 'Learn with confidence', subjects: 'Scholarship · Maths · Sinhala' },
  { title: 'Higher education', label: 'Grow your knowledge', subjects: 'Computing · Business · Engineering' },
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
  const [testimonialIndex, setTestimonialIndex] = useState(0)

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

  const changeTestimonial = (direction: -1 | 1) => {
    setTestimonialIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-slate-900">
      <div className="pointer-events-none absolute -top-32 left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-blue-200/50 blur-3xl" />
      <div className="pointer-events-none absolute right-[-12rem] top-[35rem] h-[30rem] w-[30rem] rounded-full bg-sky-100/70 blur-3xl" />
      <Navbar />

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={reveal} className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-blue-800">
              <Sparkles className="h-4 w-4" />
              A brighter way to learn
            </motion.div>
            <motion.h1 variants={reveal} className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[4.5rem]">
              Good teachers.
              <br />
              <span className="text-blue-700">Great futures.</span>
            </motion.h1>
            <motion.p variants={reveal} className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Find a class that inspires you, learn from teachers who care, and make progress at your own pace with Sipsawiya.
            </motion.p>
            <motion.div variants={reveal} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/classes" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800">
                Explore classes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/register" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50">
                Start learning <ArrowDownRight className="h-4 w-4 text-blue-700" />
              </Link>
            </motion.div>
            <motion.div variants={reveal} className="mt-9 flex items-center gap-3 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {testimonials.map((person) => (
                  <img key={person.name} src={person.image} alt="" className="h-9 w-9 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <span><strong className="text-slate-800">Made for every learner</strong> and every big goal.</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[34rem]"
          >
            <div className="absolute -left-7 top-16 h-28 w-28 rounded-full border-[18px] border-blue-100/80" />
            <div className="absolute -right-4 bottom-12 h-20 w-20 rounded-3xl bg-sky-100 rotate-12" />
            <div className="relative rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-5 shadow-[0_28px_90px_-40px_rgba(30,64,175,0.35)] sm:p-8">
              <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white"><GraduationCap className="h-6 w-6" /></div>
                    <div><p className="font-bold text-slate-900">Your learning space</p><p className="text-xs text-slate-500">A little progress adds up</p></div>
                  </div>
                  <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">On track</div>
                </div>
                <div className="rounded-xl bg-blue-50/80 p-5">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div><p className="text-xs font-bold uppercase tracking-wider text-blue-700">This week</p><p className="mt-1 text-xl font-extrabold text-slate-900">Keep your momentum</p></div>
                    <div className="rounded-lg bg-white p-2 text-blue-700"><Target className="h-5 w-5" /></div>
                  </div>
                  <div className="flex items-end gap-2">
                    {[38, 58, 46, 78, 64, 92, 72].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t-md bg-blue-600/20" style={{ height: `${height}px` }}>
                        <div className="h-full rounded-t-md bg-blue-600" style={{ transform: `scaleY(${height / 100})`, transformOrigin: 'bottom' }} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                    <div className="rounded-lg bg-indigo-50 p-2 text-indigo-700"><BookOpen className="h-4 w-4" /></div>
                    <div><p className="text-xs text-slate-500">Learn</p><p className="text-sm font-bold text-slate-900">Your way</p></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                    <div className="rounded-lg bg-sky-50 p-2 text-sky-700"><Heart className="h-4 w-4" /></div>
                    <div><p className="text-xs text-slate-500">Grow</p><p className="text-sm font-bold text-slate-900">Every day</p></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check className="h-5 w-5" /></div>
                <div><p className="text-xs text-slate-500">One step at a time</p><p className="text-sm font-bold text-slate-900">You’re doing great</p></div>
              </div>
              <div className="absolute -right-3 top-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg shadow-blue-700/20 sm:-right-5"><Play className="ml-0.5 h-5 w-5 fill-current" /></div>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-blue-100/80 bg-blue-50/60">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-8 md:grid-cols-2 md:gap-16 md:py-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-70px' }} variants={reveal}>
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-700"><Target className="h-4 w-4" /> Our vision</div>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">Make quality learning possible for everyone.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-600">We see a future where every learner can find exceptional teaching and the resources to reach their potential—wherever they are and wherever they’re starting from.</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-70px' }} variants={reveal} className="md:border-l md:border-blue-200 md:pl-12">
              <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-blue-700"><Lightbulb className="h-4 w-4" /> Our mission</div>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">Bring students and great teachers closer.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-600">We build a welcoming, practical platform that helps independent teachers share what they know and helps students learn with confidence.</p>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Meet the people behind your progress</p>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Learn from inspiring teachers.</h2>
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
                        <p className="mt-1 line-clamp-1 text-sm text-slate-500">{teacher.qualification || 'Dedicated educator'}</p>
                      </div>
                    </div>
                    <p className="mt-5 line-clamp-2 min-h-10 text-sm leading-6 text-slate-600">{teacher.specialization || 'Helping students build knowledge and confidence.'}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5 text-blue-600" />{teacher.classCount || 0} classes</span>
                      <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-blue-600" />{teacher.totalStudents || 0} learners</span>
                    </div>
                  </Link>
                </motion.div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/60 px-6 py-8 text-center">
                <p className="font-semibold text-slate-700">Our educators are ready to help you find your next step.</p>
                <Link href="/teachers" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">Explore all teachers <ArrowRight className="h-4 w-4" /></Link>
              </div>
            )}
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">What we deliver</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">More than a place to study.</h2>
              <p className="mt-4 leading-7 text-slate-600">Everything you need to connect with good teaching and keep making meaningful progress.</p>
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

        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Find your next step</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">A path for every ambition.</h2>
            </div>
            <Link href="/teachers" className="group inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">Explore subjects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningPaths.map((path, index) => (
              <motion.div key={path.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="group rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/5">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-2xl font-extrabold tracking-tight text-blue-800">{path.title}</span>
                  <ArrowRight className="h-5 w-5 text-blue-400 transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="font-bold text-slate-900">{path.label}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{path.subjects}</p>
              </motion.div>
            ))}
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
                      <p className="mt-2 text-sm text-slate-500">with {cls.teacher?.name || 'Sipsawiya teacher'}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500"><span>{cls.enrollmentCount || 0} learners</span><span className="text-blue-700">View class →</span></div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-blue-50/70">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 md:py-20">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Growing together</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">A community making progress.</h2>
            </motion.div>
            <div className="grid grid-cols-2 gap-y-10 rounded-3xl border border-blue-100 bg-white px-5 py-10 shadow-sm md:grid-cols-4 md:py-12">
              <AnimatedCounter end={stats.totalStudents || 150} label="Students" suffix="+" />
              <AnimatedCounter end={stats.totalTeachers || 25} label="Teachers" suffix="+" />
              <AnimatedCounter end={stats.totalClasses || 50} label="Classes" suffix="+" />
              <AnimatedCounter end={stats.totalEnrollments || 500} label="Enrollments" suffix="+" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">Notes from our learners</p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">Small wins. Big possibilities.</h2>
              <p className="mt-4 max-w-md leading-7 text-slate-600">Hear how students are finding their rhythm, building confidence, and moving closer to their goals.</p>
              <div className="mt-8 flex items-center gap-3">
                <button onClick={() => changeTestimonial(-1)} aria-label="Previous student story" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"><ChevronLeft className="h-5 w-5" /></button>
                <button onClick={() => changeTestimonial(1)} aria-label="Next student story" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"><ChevronRight className="h-5 w-5" /></button>
                <span className="ml-2 text-sm font-semibold text-slate-500">{String(testimonialIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
              </div>
            </motion.div>
            <motion.article key={testimonialIndex} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="relative rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-7 shadow-[0_20px_65px_-45px_rgba(30,64,175,0.4)] sm:p-10">
              <Quote className="absolute right-7 top-7 h-10 w-10 text-blue-100 sm:right-10 sm:top-10" />
              <div className="mb-6 flex gap-1 text-amber-400">{[0, 1, 2, 3, 4].map((star) => <Star key={star} className="h-4 w-4 fill-current" />)}</div>
              <p className="relative max-w-2xl text-xl font-semibold leading-9 text-slate-800 sm:text-2xl">“{testimonials[testimonialIndex].quote}”</p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blue-100 pt-6">
                <div className="flex items-center gap-3">
                  <img src={testimonials[testimonialIndex].image} alt={testimonials[testimonialIndex].name} className="h-12 w-12 rounded-full object-cover ring-4 ring-white" />
                  <div><p className="font-bold text-slate-900">{testimonials[testimonialIndex].name}</p><p className="text-sm text-slate-500">{testimonials[testimonialIndex].role}</p></div>
                </div>
                <span className="rounded-full bg-blue-100/80 px-3 py-1.5 text-xs font-bold text-blue-800">{testimonials[testimonialIndex].note}</span>
              </div>
            </motion.article>
          </div>
        </section>

        <section className="px-6 pb-20 sm:px-8 md:pb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-800 px-7 py-14 text-center text-white sm:px-14 md:py-20">
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[50px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-blue-600/60 blur-3xl" />
            <div className="relative">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10"><Award className="h-6 w-6" /></div>
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Your next chapter starts with one lesson.</h2>
              <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">Meet a great teacher, discover a new subject, and take your next step with Sipsawiya.</p>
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
