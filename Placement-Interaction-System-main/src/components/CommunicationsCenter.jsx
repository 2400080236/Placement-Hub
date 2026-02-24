import { useState } from "react";
import {
    Send, Bell, MessageSquare, Megaphone, Users, Building2,
    Plus, Clock, CheckCheck, Search, Filter, ChevronRight,
    Mail, BookOpen
} from "lucide-react";

const announcements = [
    {
        id: 1, title: "Microsoft Drive - Pre-Placement Talk Tomorrow",
        body: "All registered students are requested to attend the pre-placement talk by Microsoft on Jan 19 at 3:00 PM in Auditorium A. Formal dress code is mandatory.",
        target: "All Students", sentBy: "Placement Officer", date: "2024-01-18", type: "drive", read: 245,
    },
    {
        id: 2, title: "Amazon Internship Drive – Resume Submission Deadline",
        body: "Students who have registered for the Amazon SDE Intern drive must submit their updated resumes by Jan 20, 5:00 PM. Late submissions will not be accepted.",
        target: "CSE & IT", sentBy: "Placement Officer", date: "2024-01-17", type: "reminder", read: 198,
    },
    {
        id: 3, title: "Google Drive Postponed – New Date Announced",
        body: "The Google Product Manager drive originally scheduled for Jan 24 has been postponed to Jan 25 due to interviewer availability. Updated schedule will be shared soon.",
        target: "All Students", sentBy: "Placement Officer", date: "2024-01-16", type: "update", read: 312,
    },
];

const messages = [
    { id: 1, from: "HR - Microsoft", avatar: "M", type: "employer", time: "10:32 AM", text: "Please confirm the venue setup for the Jan 20 drive. We need projector and 50 seats.", unread: true },
    { id: 2, from: "Arjun Patel (Student)", avatar: "AP", type: "student", time: "9:15 AM", text: "I wanted to clarify whether ECE students are eligible for the Amazon SDE role.", unread: true },
    { id: 3, from: "HR - Amazon", avatar: "A", type: "employer", time: "Yesterday", text: "We're happy to offer a pre-placement talk before the main drive. Can we schedule it?", unread: false },
    { id: 4, from: "Meera Reddy (Student)", avatar: "MR", type: "student", time: "Yesterday", text: "Sir, I was shortlisted for Amazon. Can you share the interview format?", unread: false },
];

const typeColor = { drive: "#0891B2", reminder: "#D97706", update: "#7C3AED" };
const typeLabel = { drive: "Drive Update", reminder: "Reminder", update: "General Update" };

export default function CommunicationsCenter() {
    const [tab, setTab] = useState("announcements");
    const [compose, setCompose] = useState(false);
    const [form, setForm] = useState({ title: "", body: "", target: "All Students" });

    return (
        <div className="space-y-6">
            {/* Banner */}
            <div className="db-hero-banner">
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-white mb-1">Communications Center</h1>
                    <p className="text-white/80 text-sm mb-4">
                        Send announcements, message employers &amp; students, and share drive updates in one place.
                    </p>
                    <button
                        onClick={() => setCompose(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                        <Plus className="w-3.5 h-3.5" /> New Announcement
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Announcements Sent", value: "24", color: "#0891B2", icon: Megaphone },
                    { label: "Unread Messages", value: "2", color: "#D97706", icon: MessageSquare },
                    { label: "Students Reached", value: "312", color: "#059669", icon: Users },
                    { label: "Employer Threads", value: "5", color: "#7C3AED", icon: Building2 },
                ].map((s, i) => (
                    <div key={i} className="db-stat-card" style={{ borderLeftColor: s.color }}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs mb-1" style={{ color: "var(--db-text-muted)" }}>{s.label}</p>
                                <p className="text-2xl font-bold" style={{ color: "var(--db-text-primary)" }}>{s.value}</p>
                            </div>
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${s.color}18` }}>
                                <s.icon className="w-5 h-5" style={{ color: s.color }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Compose Modal */}
            {compose && (
                <div className="db-card p-5 space-y-4" style={{ border: "1.5px solid hsl(var(--primary) / 0.3)" }}>
                    <div className="flex items-center justify-between">
                        <h2 className="font-bold text-base" style={{ color: "var(--db-text-primary)" }}>
                            Compose Announcement
                        </h2>
                        <button onClick={() => setCompose(false)} className="text-xs db-btn-outline py-1 px-3">Cancel</button>
                    </div>
                    <input
                        value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                        placeholder="Announcement title…"
                        className="w-full px-4 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20"
                        style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                    />
                    <textarea
                        value={form.body} onChange={e => setForm({ ...form, body: e.target.value })}
                        placeholder="Write your message here…"
                        rows={4}
                        className="w-full px-4 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                        style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                    />
                    <div className="flex items-center gap-3">
                        <select
                            value={form.target} onChange={e => setForm({ ...form, target: e.target.value })}
                            className="flex-1 px-3 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                            style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                        >
                            <option>All Students</option>
                            <option>CSE &amp; IT</option>
                            <option>ECE Students</option>
                            <option>All Employers</option>
                            <option>Microsoft HR</option>
                            <option>Amazon HR</option>
                        </select>
                        <button
                            onClick={() => setCompose(false)}
                            className="db-btn-primary flex items-center gap-1.5 px-5 py-2 text-sm">
                            <Send className="w-3.5 h-3.5" /> Send
                        </button>
                    </div>
                </div>
            )}

            {/* Tab switch */}
            <div className="flex gap-2">
                {[
                    { key: "announcements", label: "Announcements", icon: Megaphone },
                    { key: "messages", label: "Messages", icon: MessageSquare },
                ].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === t.key ? "db-btn-primary" : "db-btn-outline"}`}>
                        <t.icon className="w-4 h-4" /> {t.label}
                        {t.key === "messages" && messages.filter(m => m.unread).length > 0 && (
                            <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
                                {messages.filter(m => m.unread).length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Announcements */}
            {tab === "announcements" && (
                <div className="space-y-4">
                    {announcements.map(a => (
                        <div key={a.id} className="db-card p-5" style={{ borderLeft: `3px solid ${typeColor[a.type]}` }}>
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                            style={{ background: `${typeColor[a.type]}18`, color: typeColor[a.type] }}>
                                            {typeLabel[a.type]}
                                        </span>
                                        <h3 className="font-semibold text-sm" style={{ color: "var(--db-text-primary)" }}>{a.title}</h3>
                                    </div>
                                    <p className="text-sm" style={{ color: "var(--db-text-secondary)" }}>{a.body}</p>
                                    <div className="flex items-center gap-4 mt-3 text-xs" style={{ color: "var(--db-text-muted)" }}>
                                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {a.target}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(a.date).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1"><CheckCheck className="w-3 h-3 text-emerald-500" /> {a.read} read</span>
                                    </div>
                                </div>
                                <button className="db-btn-outline text-xs py-1.5 px-3 flex-shrink-0 flex items-center gap-1">
                                    <Mail className="w-3.5 h-3.5" /> Resend
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Messages */}
            {tab === "messages" && (
                <div className="space-y-3">
                    {messages.map(m => (
                        <div key={m.id} className="db-card p-4 flex items-start gap-3 cursor-pointer hover:border-primary/30 transition-colors"
                            style={{ border: m.unread ? "1px solid hsl(var(--primary) / 0.25)" : undefined }}>
                            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                                style={{ background: m.type === "employer" ? "#0891B2" : "linear-gradient(135deg, hsl(174 100% 27%), hsl(187 71% 50%))" }}>
                                {m.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-0.5">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-semibold" style={{ color: "var(--db-text-primary)" }}>{m.from}</p>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded-full"
                                            style={{ background: m.type === "employer" ? "#0891B218" : "#05966918", color: m.type === "employer" ? "#0891B2" : "#059669" }}>
                                            {m.type}
                                        </span>
                                        {m.unread && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                                    </div>
                                    <span className="text-xs flex-shrink-0" style={{ color: "var(--db-text-muted)" }}>{m.time}</span>
                                </div>
                                <p className="text-sm truncate" style={{ color: "var(--db-text-secondary)" }}>{m.text}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: "var(--db-text-muted)" }} />
                        </div>
                    ))}
                    <button className="db-btn-outline w-full justify-center text-sm py-2">View All Messages</button>
                </div>
            )}
        </div>
    );
}
