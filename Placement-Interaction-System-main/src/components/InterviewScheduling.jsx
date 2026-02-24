import { useState } from "react";
import {
    Calendar, Clock, MapPin, Users, Plus, Edit2, Trash2,
    CheckCircle, AlertCircle, ChevronRight, Building2
} from "lucide-react";

const slots = [
    {
        id: 1, company: "Microsoft", role: "Software Engineer",
        date: "2024-01-20", time: "10:00 AM", duration: "45 min",
        venue: "Auditorium A", interviewer: "Mr. Rajesh Kumar",
        candidates: ["Arjun Patel", "Sneha Gupta", "Vikram Singh"],
        status: "scheduled",
    },
    {
        id: 2, company: "Amazon", role: "SDE Intern",
        date: "2024-01-22", time: "2:00 PM", duration: "30 min",
        venue: "Hall B - Room 3", interviewer: "Ms. Priya Sharma",
        candidates: ["Meera Reddy", "Rohan Das"],
        status: "scheduled",
    },
    {
        id: 3, company: "Google", role: "Product Manager",
        date: "2024-01-25", time: "11:00 AM", duration: "60 min",
        venue: "Conference Room 1", interviewer: "Mr. Anil Menon",
        candidates: ["Kavya Nair", "Abhinav Joshi", "Divya Pillai", "Aryan Mehta"],
        status: "pending-venue",
    },
    {
        id: 4, company: "Infosys", role: "Business Analyst",
        date: "2024-01-28", time: "9:30 AM", duration: "30 min",
        venue: "Seminar Hall", interviewer: "TBD",
        candidates: ["Siddharth Rao", "Anjali Singh"],
        status: "confirmed",
    },
];

const statusMap = {
    scheduled: { label: "Scheduled", cls: "db-badge-pending", icon: Clock },
    confirmed: { label: "Confirmed", cls: "db-badge-success", icon: CheckCircle },
    "pending-venue": { label: "Venue Pending", cls: "db-badge-rejected", icon: AlertCircle },
};

const colorMap = {
    Microsoft: "#0078D4", Amazon: "#FF9900", Google: "#4285F4", Infosys: "#007CC3",
};

export default function InterviewScheduling() {
    const [filter, setFilter] = useState("all");

    const filtered = filter === "all" ? slots : slots.filter(s => s.status === filter);

    return (
        <div className="space-y-6">
            {/* Banner */}
            <div className="db-hero-banner">
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-white mb-1">Interview Scheduling</h1>
                    <p className="text-white/80 text-sm mb-4">
                        Assign interview slots, manage venues &amp; timings, and avoid scheduling conflicts.
                    </p>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                        <Plus className="w-3.5 h-3.5" /> New Interview Slot
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Scheduled Today", value: "6", color: "#059669", icon: Calendar },
                    { label: "This Week", value: "18", color: "#0891B2", icon: Clock },
                    { label: "Venues Booked", value: "4", color: "#D97706", icon: MapPin },
                    { label: "Total Candidates", value: "62", color: "#7C3AED", icon: Users },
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

            {/* Filter tabs */}
            <div className="flex gap-2 flex-wrap">
                {[
                    { key: "all", label: "All Slots" },
                    { key: "confirmed", label: "Confirmed" },
                    { key: "scheduled", label: "Scheduled" },
                    { key: "pending-venue", label: "Venue Pending" },
                ].map(f => (
                    <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={filter === f.key ? "db-btn-primary text-xs py-1.5 px-4" : "db-btn-outline text-xs py-1.5 px-4"}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Slots list */}
            <div className="space-y-4">
                {filtered.map(slot => {
                    const st = statusMap[slot.status];
                    const accent = colorMap[slot.company] || "#0D9488";
                    return (
                        <div key={slot.id} className="db-card p-5" style={{ borderLeft: `3px solid ${accent}` }}>
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <h3 className="font-semibold" style={{ color: "var(--db-text-primary)" }}>{slot.company}</h3>
                                        <span className="text-primary font-medium text-sm">— {slot.role}</span>
                                        <span className={st.cls}>{st.label}</span>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                                        {[
                                            { icon: Calendar, text: `${new Date(slot.date).toLocaleDateString()} • ${slot.time}` },
                                            { icon: Clock, text: `Duration: ${slot.duration}` },
                                            { icon: MapPin, text: slot.venue },
                                            { icon: Building2, text: slot.interviewer },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-1.5 text-xs" style={{ color: "var(--db-text-muted)" }}>
                                                <item.icon className="w-3.5 h-3.5 flex-shrink-0" />
                                                <span>{item.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-2 flex-shrink-0">
                                    <button className="p-1.5 rounded-lg hover:bg-primary/10 transition-colors" style={{ color: "var(--db-text-muted)" }}>
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors text-red-400">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div style={{ borderTop: "1px solid var(--db-divider)" }} className="pt-3">
                                <p className="text-xs font-semibold mb-2" style={{ color: "var(--db-text-secondary)" }}>
                                    Candidates ({slot.candidates.length})
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {slot.candidates.map((c, i) => (
                                        <span key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                                            style={{ background: `${accent}14`, color: accent }}>
                                            <div className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
                                                style={{ background: accent }}>
                                                {c.split(" ").map(n => n[0]).join("")}
                                            </div>
                                            {c}
                                        </span>
                                    ))}
                                    <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium db-btn-outline">
                                        <Plus className="w-3 h-3" /> Add
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="db-card p-12 text-center">
                    <Calendar className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--db-text-muted)" }} />
                    <p className="font-medium" style={{ color: "var(--db-text-secondary)" }}>No interview slots found</p>
                    <p className="text-sm mt-1" style={{ color: "var(--db-text-muted)" }}>Try a different filter or schedule a new slot.</p>
                </div>
            )}

            {/* Conflict Alert */}
            <div className="db-card p-4 flex items-start gap-3" style={{ borderLeft: "3px solid #F59E0B" }}>
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--db-text-primary)" }}>Potential Conflict Detected</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--db-text-muted)" }}>
                        Amazon (Jan 22, 2:00 PM) and Infosys (Jan 28, 9:30 AM) both require Hall B. Please confirm venue availability.
                    </p>
                    <button className="flex items-center gap-1 text-xs font-semibold text-amber-500 mt-2 hover:underline">
                        Resolve <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
