import { useState } from "react";
import {
    Award, CheckCircle, Clock, XCircle, TrendingUp,
    Users, Building2, Eye, Bell, Download, Filter
} from "lucide-react";

const offers = [
    { id: 1, student: "Arjun Patel", company: "TCS", role: "Software Engineer", package: "₹7.5 LPA", offerDate: "2024-01-15", deadline: "2024-01-25", status: "accepted", branch: "CSE" },
    { id: 2, student: "Sneha Gupta", company: "Infosys", role: "Systems Engineer", package: "₹6.8 LPA", offerDate: "2024-01-14", deadline: "2024-01-24", status: "accepted", branch: "IT" },
    { id: 3, student: "Vikram Singh", company: "Wipro", role: "Project Engineer", package: "₹7.2 LPA", offerDate: "2024-01-13", deadline: "2024-01-23", status: "pending", branch: "CSE" },
    { id: 4, student: "Meera Reddy", company: "Cognizant", role: "Associate", package: "₹6.5 LPA", offerDate: "2024-01-12", deadline: "2024-01-22", status: "pending", branch: "ECE" },
    { id: 5, student: "Rohan Das", company: "HCL", role: "Graduate Engineer", package: "₹6.0 LPA", offerDate: "2024-01-11", deadline: "2024-01-21", status: "declined", branch: "CSE" },
    { id: 6, student: "Kavya Nair", company: "Accenture", role: "Business Analyst", package: "₹8.0 LPA", offerDate: "2024-01-10", deadline: "2024-01-20", status: "accepted", branch: "MCA" },
];

const statusStyles = {
    accepted: { cls: "db-badge-success", icon: CheckCircle, color: "#059669", label: "Accepted" },
    pending: { cls: "db-badge-pending", icon: Clock, color: "#D97706", label: "Awaiting Response" },
    declined: { cls: "db-badge-rejected", icon: XCircle, color: "#DC2626", label: "Declined" },
};

const companyColors = {
    TCS: "#0052CC", Infosys: "#007CC3", Wipro: "#341F97",
    Cognizant: "#0033A0", HCL: "#005095", Accenture: "#A100FF",
};

export default function OfferManagement() {
    const [filter, setFilter] = useState("all");

    const filtered = filter === "all" ? offers : offers.filter(o => o.status === filter);

    const stats = {
        total: offers.length,
        accepted: offers.filter(o => o.status === "accepted").length,
        pending: offers.filter(o => o.status === "pending").length,
        declined: offers.filter(o => o.status === "declined").length,
    };

    const acceptanceRate = Math.round((stats.accepted / stats.total) * 100);

    return (
        <div className="space-y-6">
            {/* Banner */}
            <div className="db-hero-banner">
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-white mb-1">Offer Management</h1>
                    <p className="text-white/80 text-sm mb-4">
                        Track selected candidates, confirm offer acceptance, and monitor placement outcomes.
                    </p>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                            <Download className="w-3.5 h-3.5" /> Export Offers
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                            <Bell className="w-3.5 h-3.5" /> Remind Pending
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Offers", value: stats.total, color: "#0891B2", icon: Award },
                    { label: "Accepted", value: stats.accepted, color: "#059669", icon: CheckCircle },
                    { label: "Pending Response", value: stats.pending, color: "#D97706", icon: Clock },
                    { label: "Acceptance Rate", value: `${acceptanceRate}%`, color: "#7C3AED", icon: TrendingUp },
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

            {/* Acceptance progress bar */}
            <div className="db-card p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm" style={{ color: "var(--db-text-primary)" }}>Overall Offer Acceptance Progress</h3>
                    <span className="text-sm font-bold text-emerald-500">{acceptanceRate}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: "var(--db-divider)" }}>
                    <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${acceptanceRate}%`, background: "linear-gradient(90deg, #059669, #0D9488)" }} />
                </div>
                <div className="flex justify-between text-xs mt-2" style={{ color: "var(--db-text-muted)" }}>
                    <span>{stats.accepted} accepted</span><span>{stats.pending} pending</span><span>{stats.declined} declined</span>
                </div>
            </div>

            {/* Filter */}
            <div className="flex gap-2 flex-wrap">
                {[
                    { key: "all", label: "All Offers" },
                    { key: "accepted", label: "Accepted" },
                    { key: "pending", label: "Pending" },
                    { key: "declined", label: "Declined" },
                ].map(f => (
                    <button key={f.key} onClick={() => setFilter(f.key)}
                        className={filter === f.key ? "db-btn-primary text-xs py-1.5 px-4" : "db-btn-outline text-xs py-1.5 px-4"}>
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Offers table */}
            <div className="db-card overflow-hidden">
                <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid var(--db-divider)" }}>
                    <h2 className="text-base font-bold" style={{ color: "var(--db-text-primary)" }}>Offer Tracker</h2>
                    <button className="db-btn-outline text-xs py-1.5 flex items-center gap-1.5">
                        <Filter className="w-3.5 h-3.5" /> Filter
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--db-divider)", background: "var(--db-muted, rgba(0,0,0,0.03))" }}>
                                {["Candidate", "Company & Role", "Package", "Offer Date", "Deadline", "Status", ""].map(h => (
                                    <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wide"
                                        style={{ color: "var(--db-text-muted)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(o => {
                                const st = statusStyles[o.status];
                                const accent = companyColors[o.company] || "#0D9488";
                                const deadlinePassed = new Date(o.deadline) < new Date();
                                return (
                                    <tr key={o.id} style={{ borderBottom: "1px solid var(--db-divider)" }}
                                        className="transition-colors"
                                        onMouseEnter={e => e.currentTarget.style.background = "var(--db-row-hover)"}
                                        onMouseLeave={e => e.currentTarget.style.background = ""}>
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                                                    style={{ background: "linear-gradient(135deg, hsl(174 100% 27%), hsl(187 71% 50%))" }}>
                                                    {o.student.split(" ").map(n => n[0]).join("")}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: "var(--db-text-primary)" }}>{o.student}</p>
                                                    <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{o.branch}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <p className="text-sm font-medium" style={{ color: accent }}>{o.company}</p>
                                            <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{o.role}</p>
                                        </td>
                                        <td className="py-3.5 px-4 text-sm font-bold text-emerald-500">{o.package}</td>
                                        <td className="py-3.5 px-4 text-xs" style={{ color: "var(--db-text-muted)" }}>
                                            {new Date(o.offerDate).toLocaleDateString()}
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className={`text-xs ${deadlinePassed && o.status === "pending" ? "text-red-400 font-semibold" : ""}`}
                                                style={{ color: deadlinePassed && o.status === "pending" ? undefined : "var(--db-text-muted)" }}>
                                                {new Date(o.deadline).toLocaleDateString()}
                                                {deadlinePassed && o.status === "pending" && " ⚠️"}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className={st.cls}>{st.label}</span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="flex gap-1">
                                                <button className="p-1.5 rounded-lg hover:bg-primary/10 transition-colors"
                                                    style={{ color: "var(--db-text-muted)" }}>
                                                    <Eye className="w-3.5 h-3.5" />
                                                </button>
                                                {o.status === "pending" && (
                                                    <button className="p-1.5 rounded-lg hover:bg-amber-500/10 transition-colors text-amber-500">
                                                        <Bell className="w-3.5 h-3.5" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Company breakdown */}
            <div className="db-card p-5">
                <h3 className="font-bold text-sm mb-4" style={{ color: "var(--db-text-primary)" }}>Offers by Company</h3>
                <div className="space-y-3">
                    {[...new Set(offers.map(o => o.company))].map(company => {
                        const compOffers = offers.filter(o => o.company === company);
                        const accepted = compOffers.filter(o => o.status === "accepted").length;
                        const pct = Math.round((accepted / compOffers.length) * 100);
                        const accent = companyColors[company] || "#0D9488";
                        return (
                            <div key={company}>
                                <div className="flex items-center justify-between text-xs mb-1.5">
                                    <span className="font-medium" style={{ color: "var(--db-text-secondary)" }}>{company}</span>
                                    <span style={{ color: "var(--db-text-muted)" }}>{accepted}/{compOffers.length} accepted ({pct}%)</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full" style={{ background: "var(--db-divider)" }}>
                                    <div className="h-full rounded-full transition-all duration-500"
                                        style={{ width: `${pct}%`, background: accent }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
