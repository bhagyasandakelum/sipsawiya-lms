"use client"

import { useAuth } from "@/contexts/AuthContext"
import { BookOpen, Users, Video, Clock, ArrowUpRight, Bell, PlusCircle as PlusIcon, GraduationCap, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import api from "@/lib/api"

export default function DashboardPage() {
    const { user } = useAuth()
    const isTeacher = user?.role === "TEACHER"
    const isAdmin = user?.role === "ADMIN"
    const displayName = user?.profile?.name || user?.email?.split("@")[0] || "User"

    const [stats, setStats] = useState<any[]>([])
    const [recentActivity, setRecentActivity] = useState<any[]>([])
    const [enrolledClassesList, setEnrolledClassesList] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const handleUnenroll = async (classId: string) => {
        if (!confirm("Are you sure you want to unenroll from this class? Your learning progress will be lost.")) return
        try {
            setLoading(true)
            const res = await api.delete(`/enrollments/${classId}`)
            if (res.data.success) {
                // Refresh dashboard data
                const fetchRes = await api.get("/student/dashboard")
                const dashboardData = fetchRes.data.data;
                setStats([
                    { label: "Enrolled Classes", value: dashboardData.stats.enrolledClassesCount.toString(), icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
                    { label: "Overall Progress", value: `${dashboardData.stats.overallProgress}%`, icon: GraduationCap, color: "text-purple-400", bg: "bg-purple-400/10" },
                    { label: "Lessons Completed", value: dashboardData.stats.totalMaterialsCompleted.toString(), icon: Video, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                ])
                setRecentActivity(dashboardData.activities || [])
                setEnrolledClassesList(dashboardData.enrolledClasses || [])
            }
        } catch (err: any) {
            alert(err.response?.data?.message || "Failed to unenroll")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                if (isTeacher) {
                    const statsRes = await api.get("/teacher/dashboard/stats")
                    const statsData = statsRes.data.data;
                    
                    setStats([
                        { label: "Active Classes", value: statsData.stats.totalClasses.toString(), icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
                        { label: "Total Students", value: statsData.stats.totalStudents.toString(), icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
                        { label: "Materials Uploaded", value: statsData.stats.totalMaterials.toString(), icon: Video, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    ])
                    setRecentActivity(statsData.recentActivity || [])
                } else if (isAdmin) {
                    const res = await api.get("/classes")
                    const data = Array.isArray(res.data) ? res.data : (res.data?.data?.classes || res.data?.data || [])
                    setStats([
                        { label: "Total Classes", value: data.length.toString(), icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
                        { label: "Platform Users", value: "—", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
                        { label: "Total Materials", value: data.reduce((acc: number, cls: any) => acc + (cls.materials?.length || 0), 0).toString(), icon: Video, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    ])
                } else {
                    // Student Dashboard
                    const res = await api.get("/student/dashboard")
                    const dashboardData = res.data.data;
                    
                    setStats([
                        { label: "Enrolled Classes", value: dashboardData.stats.enrolledClassesCount.toString(), icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
                        { label: "Overall Progress", value: `${dashboardData.stats.overallProgress}%`, icon: GraduationCap, color: "text-purple-400", bg: "bg-purple-400/10" },
                        { label: "Lessons Completed", value: dashboardData.stats.totalMaterialsCompleted.toString(), icon: Video, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                    ])
                    setRecentActivity(dashboardData.activities || [])
                    setEnrolledClassesList(dashboardData.enrolledClasses || [])
                }
            } catch (err) {
                console.error("Failed to fetch dashboard summary", err)
                setStats([
                    { label: "Classes", value: "0", icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
                    { label: "Users", value: "—", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
                    { label: "Materials", value: "0", icon: Video, color: "text-emerald-400", bg: "bg-emerald-400/10" },
                ])
            } finally {
                setLoading(false)
            }
        }

        if (user) {
            fetchDashboardData()
        }
    }, [user, isTeacher, isAdmin])

    if (loading) {
        return <div className="animate-pulse space-y-8">
            <div className="h-8 bg-white/10 rounded w-1/3"></div>
            <div className="flex gap-6"><div className="h-32 bg-white/10 rounded flex-1"></div><div className="h-32 bg-white/10 rounded flex-1"></div><div className="h-32 bg-white/10 rounded flex-1"></div></div>
        </div>
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Welcome back, {displayName}!</h1>
                <p className="text-muted-foreground mt-1">Here's what's happening with your classes today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass p-6 rounded-3xl relative overflow-hidden group">
                        <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                            <stat.icon size={24} />
                        </div>
                        <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                        <div className={`absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all ${stat.color}`}>
                            <ArrowUpRight size={20} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Enrolled Classes (Student Only) */}
            {!isTeacher && !isAdmin && (
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-white">Your Enrolled Classes</h2>
                    {enrolledClassesList.length === 0 ? (
                        <div className="glass p-12 text-center rounded-3xl border border-white/5 text-muted-foreground">
                            <BookOpen className="w-12 h-12 mx-auto opacity-20 mb-4" />
                            <p className="font-semibold text-white">You aren't enrolled in any classes yet.</p>
                            <p className="text-sm mt-1 mb-6">Explore courses and start learning today!</p>
                            <Link href="/dashboard/classes" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 transition-all rounded-xl font-bold text-white text-sm inline-flex items-center gap-2">
                                Browse Courses
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrolledClassesList.map((cls) => (
                                <div key={cls.id} className="glass rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 group border border-white/5 flex flex-col justify-between">
                                    <Link href={`/dashboard/classes/${cls.id}`} className="block">
                                        <div className="h-32 premium-gradient relative" style={cls.thumbnail ? { backgroundImage: `url(${cls.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}>
                                            <div className="absolute inset-0 bg-black/40" />
                                            {cls.year && (
                                                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                                                    {cls.year}
                                                </div>
                                            )}
                                        </div>
                                    </Link>
                                    <div className="p-6 flex-1 flex flex-col justify-between">
                                        <div>
                                            <Link href={`/dashboard/classes/${cls.id}`}>
                                                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">{cls.name}</h3>
                                            </Link>
                                            <p className="text-xs text-muted-foreground mt-1">Instructor: {cls.teacher?.name}</p>

                                            {/* Progress Bar */}
                                            <div className="mt-5 space-y-2">
                                                <div className="flex justify-between text-xs font-semibold">
                                                    <span className="text-muted-foreground">Progress</span>
                                                    <span className="text-blue-400">{cls.progress}%</span>
                                                </div>
                                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                                                    <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${cls.progress}%` }} />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-xs text-muted-foreground">
                                            <span>
                                                Active: {cls.lastAccessedAt ? new Date(cls.lastAccessedAt).toLocaleDateString() : "Never"}
                                            </span>
                                            <button
                                                onClick={() => handleUnenroll(cls.id)}
                                                className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1 transition-colors"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" /> Unenroll
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass p-8 rounded-3xl flex flex-col h-full">
                    <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
                    <div className="space-y-4 flex-1">
                        {recentActivity.length > 0 ? (
                            recentActivity.map((act) => (
                                <div key={act.id} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${act.type === "notice" || act.type === "announcement" ? "bg-purple-500/10 text-purple-400" : "bg-blue-500/10 text-blue-400"
                                        }`}>
                                        {act.type === "notice" || act.type === "announcement" ? <Bell size={18} /> : <Clock size={18} />}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-bold text-xs text-blue-400">{act.className}</p>
                                        <p className="font-medium text-sm text-white truncate">{act.title}</p>
                                        {act.content && <p className="text-xs text-muted-foreground truncate">{act.content}</p>}
                                        <p className="text-[10px] text-muted-foreground/60 mt-1">{new Date(act.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center gap-4 text-muted-foreground justify-center h-full py-12 border-2 border-dashed border-white/5 rounded-2xl">
                                <p>No recent activity found.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="glass p-8 rounded-3xl">
                    <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {isTeacher ? (
                            <>
                                <Link href="/dashboard/classes/new" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500 transition-all text-left group">
                                    <div className="p-2 w-fit bg-blue-500/10 rounded-lg mb-4 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                        <PlusIcon size={20} />
                                    </div>
                                    <p className="font-bold text-sm">Create Class</p>
                                </Link>
                                <Link href="/dashboard/profile" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500 transition-all text-left group">
                                    <div className="p-2 w-fit bg-purple-500/10 rounded-lg mb-4 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                        <Bell size={20} />
                                    </div>
                                    <p className="font-bold text-sm">Edit Profile</p>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/teachers" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500 transition-all text-left group">
                                    <div className="p-2 w-fit bg-blue-500/10 rounded-lg mb-4 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                        <Users size={20} />
                                    </div>
                                    <p className="font-bold text-sm">Find Teachers</p>
                                </Link>
                                <Link href="/dashboard/classes" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500 transition-all text-left group">
                                    <div className="p-2 w-fit bg-purple-500/10 rounded-lg mb-4 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                        <BookOpen size={20} />
                                    </div>
                                    <p className="font-bold text-sm">Browse Courses</p>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
