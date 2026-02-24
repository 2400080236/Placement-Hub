import { useState } from "react";
import {
    Users, CheckCircle, XCircle, Clock, Search, Filter,
    Bell, ChevronDown, Eye, TrendingUp, AlertTriangle
} from "lucide-react";

const candidates = [
    { id: 1, name: "Arjun Patel", branch: "CSE", cgpa: 8.7, company: "Microsoft", role: "Software Engineer", appliedDate: "2024-01-10", status: "approved", notified: true },
    { id: 2, name: "Sneha Gupta", branch: "IT", cgpa: 9.1, company: "Microsoft", role: "Software Engineer", appliedDate: "2024-01-10", status: "approved", notified: true },
    { id: 3, name: "Vikram Singh", branch: "CSE", cgpa: 7.8, company: "Microsoft", role: "Software Engineer", appliedDate: "2024-01-11", status: "pending", notified: false },
    { id: 4, name: "Meera Reddy", branch: "ECE", cgpa: 8.3, company: "Amazon", role: "SDE Intern", appliedDate: "2024-01-12", status: "pending", notified: false },
    { id: 5, name: "Rohan Das", branch: "CSE", cgpa: 8.0, company: "Amazon", role: "SDE Intern", appliedDate: "2024-01-12", status: "approved", notified: false },
    { id: 6, name: "Kavya Nair", branch: "MCA", cgpa: 9.4, company: "Google", role: "Product Manager", appliedDate: "2024-01-13", status: "rejected", notified: true },
    { id: 7, name: "Abhinav Joshi", branch: "CSE", cgpa: 8.9, company: "Google", role: "Product Manager", appliedDate: "2024-01-13", status: "pending", notified: false },
    { id: 8, name: "Divya Pillai", branch: "IT", cgpa: 7.5, company: "Infosys", role: "Business Analyst", appliedDate: "2024-01-14", status: "approved", notified: true },
];

const statusStyles = {
    approved: { cls: "db-badge-success", icon: CheckCircle, color: "#059669" },
    pending: { cls: "db-badge-pending", icon: Clock, color: "#D97706" },
    rejected: { cls: "db-badge-rejected", icon: XCircle, color: "#DC2626" },
};

export default function ShortlistManagement() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [companyFilter, setCompanyFilter] = useState("all");
    const [data, setData] = useState(candidates);

    const companies = [...new Set(candidates.map(c => c.company))];

    const filtered = data.filter(c => {
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.company.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "all" || c.status === statusFilter;
        const matchCompany = companyFilter === "all" || c.company === companyFilter;
        return matchSearch && matchStatus && matchCompany;
    });

    const approve = (id) => setData(d => d.map(c => c.id === id ? { ...c, status: "approved" } : c));
    const reject = (id) => setData(d => d.map(c => c.id === id ? { ...c, status: "rejected" } : c));
    const notify = (id) => setData(d => d.map(c => c.id === id ? { ...c, notified: true } : c));

    const stats = {
        total: data.length,
        approved: data.filter(c => c.status === "approved").length,
        pending: data.filter(c => c.status === "pending").length,
        rejected: data.filter(c => c.status === "rejected").length,
    };

    return (
        <div className="space-y-6">
            {/* Banner */}
            <div className="db-hero-banner">
                <div className="relative z-10">
                    <h1 className="text-2xl font-bold text-white mb-1">Shortlist Management</h1>
                    <p className="text-white/80 text-sm mb-4">
                        Review shortlisted candidates, approve eligibility, and notify students of their status.
                    </p>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                            <Bell className="w-3.5 h-3.5" /> Notify All Pending
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors">
                            <Filter className="w-3.5 h-3.5" /> Bulk Action
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Shortlisted", value: stats.total, color: "#0891B2", icon: Users },
                    { label: "Approved", value: stats.approved, color: "#059669", icon: CheckCircle },
                    { label: "Pending Review", value: stats.pending, color: "#D97706", icon: Clock },
                    { label: "Rejected", value: stats.rejected, color: "#DC2626", icon: XCircle },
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

            {/* Filters */}
            <div className="db-card p-4 flex flex-wrap gap-3 items-center">
                <div className="relative flex-1 min-w-48">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: "var(--db-text-muted)" }} />
                    <input
                        value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search by name or company…"
                        className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20"
                        style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                    />
                </div>

                {/* Status filter */}
                <div className="relative">
                    <select
                        value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                        className="pl-3 pr-8 py-1.5 text-sm rounded-lg border appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                        style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                    >
                        <option value="all">All Status</option>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "var(--db-text-muted)" }} />
                </div>

                {/* Company filter */}
                <div className="relative">
                    <select
                        value={companyFilter} onChange={e => setCompanyFilter(e.target.value)}
                        className="pl-3 pr-8 py-1.5 text-sm rounded-lg border appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                        style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
                    >
                        <option value="all">All Companies</option>
                        {companies.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "var(--db-text-muted)" }} />
                </div>
            </div>

            {/* Table */}
            <div className="db-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--db-divider)", background: "var(--db-muted, rgba(0,0,0,0.03))" }}>
                                {["Candidate", "Branch / CGPA", "Company & Role", "Applied", "Status", "Notified", "Actions"].map(h => (
                                    <th key={h} className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wide"
                                        style={{ color: "var(--db-text-muted)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(c => {
                                const st = statusStyles[c.status];
                                return (
                                    <tr key={c.id} style={{ borderBottom: "1px solid var(--db-divider)" }}
                                        className="transition-colors"
                                        onMouseEnter={e => e.currentTarget.style.background = "var(--db-row-hover)"}
                                        onMouseLeave={e => e.currentTarget.style.background = ""}>

                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                                                    style={{ background: "linear-gradient(135deg, hsl(174 100% 27%), hsl(187 71% 50%))" }}>
                                                    {c.name.split(" ").map(n => n[0]).join("")}
                                                </div>
                                                <span className="text-sm font-medium" style={{ color: "var(--db-text-primary)" }}>{c.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-sm" style={{ color: "var(--db-text-secondary)" }}>{c.branch}</p>
                                            <p className="text-xs font-semibold text-emerald-500">{c.cgpa} GPA</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-sm font-medium text-primary">{c.company}</p>
                                            <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{c.role}</p>
                                        </td>
                                        <td className="py-3 px-4 text-xs" style={{ color: "var(--db-text-muted)" }}>
                                            {new Date(c.appliedDate).toLocaleDateString()}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={st.cls}>{c.status}</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            {c.notified
                                                ? <span className="db-badge-success">Notified</span>
                                                : <button onClick={() => notify(c.id)}
                                                    className="db-btn-outline text-xs py-1 px-2 flex items-center gap-1">
                                                    <Bell className="w-3 h-3" /> Notify
                                                </button>}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex gap-1">
                                                <button className="p-1.5 rounded-lg hover:bg-primary/10 transition-colors"
                                                    style={{ color: "var(--db-text-muted)" }} title="View Profile">
                                                    <Eye className="w-3.5 h-3.5" />
                                                </button>
                                                {c.status === "pending" && (
                                                    <>
                                                        <button onClick={() => approve(c.id)}
                                                            className="p-1.5 rounded-lg hover:bg-emerald-500/10 transition-colors text-emerald-500" title="Approve">
                                                            <CheckCircle className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button onClick={() => reject(c.id)}
                                                            className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors text-red-400" title="Reject">
                                                            <XCircle className="w-3.5 h-3.5" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filtered.length === 0 && (
                    <div className="p-12 text-center">
                        <Users className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--db-text-muted)" }} />
                        <p className="font-medium" style={{ color: "var(--db-text-secondary)" }}>No candidates match your search</p>
                    </div>
                )}
                <div className="p-4 flex items-center justify-between" style={{ borderTop: "1px solid var(--db-divider)" }}>
                    <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>
                        Showing {filtered.length} of {data.length} candidates
                    </p>
                    <button className="db-btn-outline text-sm py-1.5 px-5">Load More</button>
                </div>
            </div>

            {/* Pending alert */}
            {stats.pending > 0 && (
                <div className="db-card p-4 flex items-start gap-3" style={{ borderLeft: "3px solid #D97706" }}>
                    <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold" style={{ color: "var(--db-text-primary)" }}>
                            {stats.pending} candidates awaiting review
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: "var(--db-text-muted)" }}>
                            Please approve or reject pending shortlists before the drive dates.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
