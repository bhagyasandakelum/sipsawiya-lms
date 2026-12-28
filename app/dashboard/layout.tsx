"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
    LayoutDashboard,
    BookOpen,
    User,
    LogOut,
    GraduationCap,
    Menu,
    X,
    Loader2,
    PlusCircle,
    Bell,
    Check
} from "lucide-react"
import { useState, useEffect } from "react"
import api from "@/lib/api"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, isAuthenticated, isLoading, logout } = useAuth()
    const router = useRouter()
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [notifications, setNotifications] = useState<any[]>([])
    const [isNotifOpen, setIsNotifOpen] = useState(false)

    const fetchNotifications = async () => {
        try {
            const res = await api.get("/notifications")
            if (res.data?.success) {
                setNotifications(res.data.data)
            }
        } catch (err) {
            console.error("Failed to fetch notifications", err)
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            fetchNotifications()
            const interval = setInterval(fetchNotifications, 60000)
            return () => clearInterval(interval)
        }
    }, [isAuthenticated])

    const markAllRead = async () => {
        try {
            await api.post("/notifications/read-all")
            setNotifications(prev => prev.map(n => ({ ...n, read: true })))
        } catch (err) {
            console.error("Failed to mark all as read", err)
        }
    }

    const handleNotifClick = async (id: string) => {
        try {
            await api.patch(`/notifications/${id}/read`)
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
        } catch (err) {
            console.error("Failed to mark notification as read", err)
        }
    }

    const unreadCount = notifications.filter(n => !n.read).length

    // Enforce login
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/login")
        }
    }, [isLoading, isAuthenticated, router])

    if (isLoading || !isAuthenticated || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background/80 backdrop-blur-sm">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            </div>
        )
    }

    const isTeacher = user.role === "TEACHER"
    const isAdmin = user.role === "ADMIN"
    const displayName = user.profile?.name || user.email.split("@")[0]

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
        { icon: BookOpen, label: isTeacher ? "My Classes" : "My Enrollments", href: "/dashboard/classes" },
        { icon: User, label: "Profile", href: "/dashboard/profile" },
    ]

    const handleLogout = async () => {
        await logout()
        router.push("/login")
    }

    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Sidebar */}
            <aside className={`fixed md:relative z-40 h-full glass border-r border-white/5 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} overflow-y-auto overflow-x-hidden scrollbar-hide`}>
                <div className="flex flex-col h-full p-4">
                    <div className="flex items-center justify-between mb-10 px-2 mt-2">
                        {isSidebarOpen ? (
                            <Link href="/" className="flex items-center gap-2">
                                <GraduationCap className="w-8 h-8 text-blue-400" />
                                <span className="text-xl font-bold tracking-tight text-white">Sipsawiya</span>
                            </Link>
                        ) : (
                            <GraduationCap className="w-8 h-8 text-blue-400 mx-auto" />
                        )}
                    </div>

                    <nav className="flex-1 space-y-2">
                        {menuItems.map((item) => (
                            <div key={item.label}>
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-muted-foreground hover:text-white group"
                                >
                                    <item.icon className="w-5 h-5 flex-shrink-0 group-hover:text-blue-400 transition-colors" />
                                    {isSidebarOpen && <span className="font-medium">{item.label}</span>}
                                </Link>

                                {/* Sidebar classes list */}
                                {isSidebarOpen && (item.href === "/dashboard/classes") && (
                                    <SidebarClassesList isTeacher={isTeacher} />
                                )}
                            </div>
                        ))}

                        {isTeacher && isSidebarOpen && (
                            <div className="pt-8 pb-2 px-4 uppercase text-[10px] font-bold text-muted-foreground tracking-widest border-t border-white/5 mt-4">
                                Teacher Actions
                            </div>
                        )}

                        {isTeacher && (
                            <Link
                                href="/dashboard/classes/new"
                                className="flex items-center gap-4 px-4 py-3 rounded-xl bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 transition-all shadow-[0_4px_12px_rgba(37,99,235,0.1)]"
                            >
                                <PlusCircle className="w-5 h-5 flex-shrink-0" />
                                {isSidebarOpen && <span className="font-medium text-sm">Create Class</span>}
                            </Link>
                        )}
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-500/10 text-muted-foreground hover:text-red-400 transition-all mt-auto"
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {isSidebarOpen && <span className="font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-30">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 hover:bg-white/5 text-muted-foreground rounded-lg transition-all"
                    >
                        {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <div className="flex items-center gap-4">
                        {/* Notifications Bell */}
                        <div className="relative">
                            <button
                                onClick={() => {
                                    setIsNotifOpen(!isNotifOpen)
                                    if (!isNotifOpen) fetchNotifications()
                                }}
                                className="p-2.5 hover:bg-white/5 text-muted-foreground hover:text-white rounded-xl transition-all relative border border-white/5 bg-white/[0.01]"
                            >
                                <Bell className="w-5 h-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-5 text-center leading-none border-2 border-background scale-95 shadow-lg shadow-red-500/20">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {isNotifOpen && (
                                <div className="absolute right-0 mt-3 w-80 glass border border-white/10 rounded-2xl shadow-2xl p-4 z-50 text-white animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                                        <h4 className="font-bold text-sm">Notifications</h4>
                                        {unreadCount > 0 && (
                                            <button
                                                onClick={markAllRead}
                                                className="text-[11px] text-blue-400 font-bold hover:underline"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-64 overflow-y-auto space-y-2 pr-1 scrollbar-hide">
                                        {notifications.length === 0 ? (
                                            <p className="text-xs text-muted-foreground text-center py-6">No notifications yet.</p>
                                        ) : (
                                            notifications.map((notif) => (
                                                <div
                                                    key={notif.id}
                                                    onClick={() => handleNotifClick(notif.id)}
                                                    className={`p-3 rounded-xl border transition-all text-left cursor-pointer ${
                                                        notif.read
                                                            ? "bg-white/[0.01] border-white/5 text-muted-foreground"
                                                            : "bg-blue-500/5 border-blue-500/10 text-white hover:bg-blue-500/10"
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-start gap-2">
                                                        <h5 className="font-bold text-xs truncate max-w-[85%]">{notif.title}</h5>
                                                        {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1" />}
                                                    </div>
                                                    <p className="text-[11px] text-muted-foreground mt-1 leading-normal">{notif.content}</p>
                                                    <span className="text-[9px] text-muted-foreground/60 block mt-2">{new Date(notif.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold">{displayName}</p>
                            <p className="text-[11px] text-muted-foreground uppercase tracking-widest">{user.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full premium-gradient flex items-center justify-center font-bold">
                            {displayName?.[0]?.toUpperCase() || "U"}
                        </div>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}

function SidebarClassesList({ isTeacher }: { isTeacher: boolean }) {
    const [classes, setClasses] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                // This will call the Express backend once class routes are added
                const res = await api.get("/classes")
                if (res.data) {
                    setClasses(Array.isArray(res.data) ? res.data : res.data.data || [])
                }
            } catch (err) {
                // Classes API might not be implemented yet
                console.error("Failed to fetch classes for sidebar")
            } finally {
                setLoading(false)
            }
        }
        fetchClasses()
    }, [])

    if (loading) {
        return (
            <div className="pl-12 py-2 text-xs text-muted-foreground flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin" />
                Loading classes...
            </div>
        )
    }

    if (classes.length === 0) {
        return <div className="pl-12 py-2 text-xs text-muted-foreground italic">No classes found.</div>
    }

    return (
        <div className="flex flex-col gap-1 mt-1 mb-3">
            {classes.map((cls) => (
                <Link
                    key={cls.id}
                    href={`/dashboard/classes/${cls.id}`}
                    className="pl-12 pr-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all truncate border-l-2 border-transparent hover:border-blue-500 ml-2"
                >
                    {cls.name}
                </Link>
            ))}
        </div>
    )
}
