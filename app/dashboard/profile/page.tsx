"use client"

import { useState, useEffect } from "react"
import { User, Mail, Lock, BookOpen, GraduationCap, FileText, CheckCircle2, Loader2, Camera } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import api from "@/lib/api"

export default function ProfilePage() {
    const { user: authUser, refreshUser } = useAuth()
    const isTeacher = authUser?.role === "TEACHER"
    const isStudent = authUser?.role === "STUDENT"

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        bio: "",
        institution: "",
        academicLevel: "",
        qualification: "",
        experience: "",
        specialization: "",
        image: ""
    })
    const [message, setMessage] = useState({ type: "", text: "" })

    // Password fields
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [passwordMessage, setPasswordMessage] = useState({ type: "", text: "" })
    const [passwordSaving, setPasswordSaving] = useState(false)

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        try {
            const res = await api.get("/profile/me")
            if (res.data?.success) {
                const profileData = res.data.data
                setProfile({
                    name: profileData.profile?.name || "",
                    email: profileData.email || "",
                    bio: profileData.profile?.bio || "",
                    institution: profileData.profile?.institution || "",
                    academicLevel: profileData.profile?.academicLevel || "",
                    qualification: profileData.profile?.qualification || "",
                    experience: profileData.profile?.experience || "",
                    specialization: profileData.profile?.specialization || "",
                    image: profileData.profile?.profilePicture || ""
                })
            }
        } catch (err) {
            console.error("Failed to fetch profile")
        } finally {
            setLoading(false)
        }
    }

    const handleSaveProfile = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setMessage({ type: "", text: "" })

        try {
            const res = await api.put("/profile/me", {
                name: profile.name,
                institution: isStudent ? profile.institution : undefined,
                academicLevel: isStudent ? profile.academicLevel : undefined,
                qualification: isTeacher ? profile.qualification : undefined,
                experience: isTeacher ? profile.experience : undefined,
                specialization: isTeacher ? profile.specialization : undefined,
                bio: isTeacher ? profile.bio : undefined
            })

            if (res.data?.success) {
                setMessage({ type: "success", text: "Profile updated successfully!" })
                await refreshUser()
            } else {
                setMessage({ type: "error", text: "Failed to update profile" })
            }
        } catch (err: any) {
            setMessage({ type: "error", text: err.response?.data?.message || "Failed to update profile" })
        } finally {
            setSaving(false)
        }
    }

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordMessage({ type: "error", text: "All password fields are required" })
            return
        }
        if (newPassword !== confirmPassword) {
            setPasswordMessage({ type: "error", text: "New passwords do not match" })
            return
        }
        if (newPassword.length < 8) {
            setPasswordMessage({ type: "error", text: "New password must be at least 8 characters" })
            return
        }

        setPasswordSaving(true)
        setPasswordMessage({ type: "", text: "" })

        try {
            const res = await api.put("/profile/me/password", {
                currentPassword,
                newPassword
            })
            if (res.data?.success) {
                setPasswordMessage({ type: "success", text: "Password changed successfully!" })
                setCurrentPassword("")
                setNewPassword("")
                setConfirmPassword("")
            }
        } catch (err: any) {
            setPasswordMessage({
                type: "error",
                text: err.response?.data?.message || "Failed to change password"
            })
        } finally {
            setPasswordSaving(false)
        }
    }

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const formData = new FormData()
        formData.append("avatar", file)

        try {
            setSaving(true)
            const res = await api.post("/profile/me/avatar", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            })
            if (res.data?.success) {
                setProfile(prev => ({ ...prev, image: res.data.data.profilePicture }))
                setMessage({ type: "success", text: "Profile picture updated!" })
                await refreshUser()
            }
        } catch (err: any) {
            setMessage({ type: "error", text: err.response?.data?.message || "Failed to upload avatar" })
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        )
    }

    const initialLetter = profile.name ? profile.name[0]?.toUpperCase() : "U"

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20 text-white">
            <div>
                <h1 className="text-3xl font-bold">Account Settings</h1>
                <p className="text-muted-foreground mt-1">Manage your profile and public presence</p>
            </div>

            {/* Profile Header Card */}
            <div className="glass p-8 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 border border-white/5">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full premium-gradient flex items-center justify-center text-4xl font-bold overflow-hidden border-4 border-white/5 shadow-2xl">
                        {profile.image ? (
                            <img src={`${api.defaults.baseURL?.replace('/api', '') || ''}${profile.image}`} alt={profile.name} className="w-full h-full object-cover" />
                        ) : (
                            initialLetter
                        )}
                    </div>
                    <label className="absolute bottom-0 right-0 p-2.5 bg-blue-600 rounded-full text-white shadow-xl hover:scale-110 transition-all active:scale-95 cursor-pointer border border-white/10">
                        <Camera className="w-4 h-4" />
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleAvatarUpload}
                        />
                    </label>
                </div>
                <div className="space-y-1 text-center md:text-left flex-1">
                    <h2 className="text-2xl font-bold">{profile.name}</h2>
                    <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2">
                        <Mail className="w-4 h-4 text-blue-400" /> {profile.email}
                    </p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{authUser?.role}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Personal Information Form */}
                <form onSubmit={handleSaveProfile} className="glass p-8 rounded-[2rem] space-y-6 border border-white/5 flex flex-col justify-between">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                                <User className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold">Personal Information</h3>
                        </div>

                        {message.text && (
                            <div className={`p-4 rounded-xl flex items-center gap-3 text-xs font-semibold ${message.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                <span>{message.text}</span>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Email Address (Read-only)</label>
                                <input
                                    type="email"
                                    disabled
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none opacity-50 cursor-not-allowed text-sm"
                                    value={profile.email}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full mt-6 py-3.5 premium-gradient rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                    >
                        {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Profile"}
                    </button>
                </form>

                {/* Change Password Form */}
                <form onSubmit={handlePasswordChange} className="glass p-8 rounded-[2rem] space-y-6 border border-white/5 flex flex-col justify-between">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400">
                                <Lock className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold">Security & Password</h3>
                        </div>

                        {passwordMessage.text && (
                            <div className={`p-4 rounded-xl flex items-center gap-3 text-xs font-semibold ${passwordMessage.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                <span>{passwordMessage.text}</span>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Current Password</label>
                                <input
                                    type="password"
                                    required
                                    placeholder="Enter current password"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">New Password</label>
                                <input
                                    type="password"
                                    required
                                    placeholder="Min. 8 characters"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium ml-1">Confirm New Password</label>
                                <input
                                    type="password"
                                    required
                                    placeholder="Re-enter new password"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={passwordSaving}
                        className="w-full mt-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                    >
                        {passwordSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Change Password"}
                    </button>
                </form>
            </div>

            {/* Dynamic Role-Based Details Card */}
            {(isStudent || isTeacher) && (
                <form onSubmit={handleSaveProfile} className="glass p-8 rounded-[2rem] space-y-6 border border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold">{isStudent ? "Academic Information" : "Professional Details"}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {isStudent ? (
                            <>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium ml-1">School / Institution</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                        value={profile.institution}
                                        placeholder="e.g. University of Colombo"
                                        onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium ml-1">Academic Level</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                        value={profile.academicLevel}
                                        placeholder="e.g. Undergrad, High School"
                                        onChange={(e) => setProfile({ ...profile, academicLevel: e.target.value })}
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium ml-1">Highest Qualification</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                        value={profile.qualification}
                                        placeholder="e.g. B.Sc. in Physics"
                                        onChange={(e) => setProfile({ ...profile, qualification: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium ml-1">Experience</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                        value={profile.experience}
                                        placeholder="e.g. 5 Years"
                                        onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium ml-1">Specialization / Subjects</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm"
                                        value={profile.specialization}
                                        placeholder="e.g. Combined Mathematics"
                                        onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium ml-1">Short Bio</label>
                                    <textarea
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500 outline-none transition-all text-sm resize-none"
                                        value={profile.bio}
                                        placeholder="Tell students about yourself..."
                                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 w-fit ml-auto text-sm shadow-lg shadow-blue-600/10"
                    >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Details"}
                    </button>
                </form>
            )}
        </div>
    )
}
