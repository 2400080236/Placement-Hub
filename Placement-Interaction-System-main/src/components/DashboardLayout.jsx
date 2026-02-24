import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    LayoutDashboard, GraduationCap, Building2, ClipboardList, Users,
    Briefcase, FileText, Bell, Search, LogOut, Menu, ChevronLeft,
    UserCircle, BarChart3, Activity, Plus, Calendar, Sun, Moon,
    MessageSquare, ListChecks, Award, Clock
} from "lucide-react";

/* ─── per-role sidebar config ─── */
const ROLE_CONFIG = {
    student: {
        label: "Student",
        icon: GraduationCap,
        nav: [
            { id: "dashboard", label: "Jobs", icon: Briefcase },
            { id: "applications", label: "My Applications", icon: FileText },
            { id: "profile", label: "Profile", icon: UserCircle },
            { id: "notifications", label: "Notifications", icon: Bell },
        ],
    },
    employer: {
        label: "Employer",
        icon: Building2,
        nav: [
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "post-job", label: "Post Job", icon: Plus },
            { id: "applicants", label: "Candidates", icon: Users },
        ],
    },
    "placement-officer": {
        label: "Placement Officer",
        icon: ClipboardList,
        nav: [
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "drives", label: "Drives", icon: Calendar },
            { id: "interview-scheduling", label: "Interview Scheduling", icon: Clock },
            { id: "shortlist", label: "Shortlist Management", icon: ListChecks },
            { id: "communications", label: "Communications", icon: MessageSquare },
            { id: "offers", label: "Offer Management", icon: Award },
            { id: "reports", label: "Reports", icon: BarChart3 },
        ],
    },
    admin: {
        label: "Admin",
        icon: Users,
        nav: [
            { id: "dashboard", label: "Overview", icon: LayoutDashboard },
            { id: "users", label: "User Management", icon: Users },
            { id: "activity", label: "Activity Log", icon: Activity },
        ],
    },
};

const DashboardLayout = ({ role, activeTab, onTabChange, children }) => {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);
    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") || "light"
    );

    const config = ROLE_CONFIG[role] || ROLE_CONFIG.student;
    const RoleIcon = config.icon;
    const isAdmin = role === "admin";

    /* Sync theme with document */
    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");
    const isDark = theme === "dark";

    const handleLogout = () => navigate("/");

    /* ── Inline style helpers that adapt to dark ── */
    const iconBg = {
        background: (isAdmin ? "var(--db-admin-banner)" : "var(--gradient-hero)"),
    };
    const inputStyle = {
        background: "var(--db-input-bg)",
        borderColor: "var(--db-input-border)",
        color: "var(--db-text-primary)",
    };
    const topbarBtnStyle = {
        color: "var(--db-text-secondary)",
        borderColor: "var(--db-card-border)",
    };
    const topbarBtnHoverClass = isDark
        ? "hover:bg-slate-700"
        : "hover:bg-slate-100";

    return (
        <div className="flex h-screen overflow-hidden" style={{ background: "var(--db-content-bg)" }}>

            {/* ── Sidebar ── */}
            <aside
                className="db-sidebar flex-shrink-0 flex flex-col h-full z-30"
                style={{ width: collapsed ? "var(--db-sidebar-collapsed)" : "var(--db-sidebar-width)" }}
            >
                {/* Logo / brand */}
                <div
                    className="flex items-center h-16 px-3 flex-shrink-0 border-b"
                    style={{ borderColor: "var(--db-sidebar-border)" }}
                >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={iconBg}>
                        <RoleIcon className="w-5 h-5 text-white" />
                    </div>
                    {!collapsed && (
                        <div className="ml-3 overflow-hidden" style={{ animation: "db-sidebar-in 0.18s ease both" }}>
                            <p className="text-sm font-bold leading-tight" style={{ color: "var(--db-text-primary)" }}>
                                PlacementHub
                            </p>
                            <p className="text-[10px] leading-tight truncate" style={{ color: "var(--db-text-muted)" }}>
                                {config.label} Portal
                            </p>
                        </div>
                    )}
                </div>

                {/* Nav links */}
                <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
                    {config.nav.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => onTabChange(id)}
                            className={`db-nav-item w-full text-left ${activeTab === id ? "active" : ""}`}
                            style={
                                activeTab === id && isAdmin
                                    ? { background: "rgba(67,56,202,0.12)", color: "#6366F1" }
                                    : {}
                            }
                            title={collapsed ? label : undefined}
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            {!collapsed && <span>{label}</span>}
                        </button>
                    ))}
                </nav>

                {/* Theme toggle + collapse */}
                <div
                    className="flex-shrink-0 border-t px-2 py-3 space-y-0.5"
                    style={{ borderColor: "var(--db-sidebar-border)" }}
                >
                    {/* Theme toggle */}
                    <button
                        onClick={toggleTheme}
                        className="db-nav-item w-full"
                        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {isDark
                            ? <Sun className="w-4 h-4 flex-shrink-0 text-amber-400" />
                            : <Moon className="w-4 h-4 flex-shrink-0" />
                        }
                        {!collapsed && (
                            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                        )}
                    </button>

                    {/* Collapse */}
                    <button
                        onClick={() => setCollapsed(c => !c)}
                        className="db-nav-item w-full justify-center"
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        {collapsed
                            ? <Menu className="w-4 h-4" />
                            : <><ChevronLeft className="w-4 h-4" /><span>Collapse</span></>
                        }
                    </button>
                </div>
            </aside>

            {/* ── Main area ── */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Glass topbar */}
                <header className="db-topbar h-16 flex items-center px-5 gap-4 flex-shrink-0 z-20">

                    {/* Search */}
                    <div className="relative flex-1 max-w-xs">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
                            style={{ color: "var(--db-text-muted)" }}
                        />
                        <input
                            type="text"
                            placeholder="Quick search…"
                            className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20"
                            style={{
                                ...inputStyle,
                                "::placeholder": { color: "var(--db-text-muted)" },
                            }}
                        />
                    </div>

                    <div className="flex items-center gap-2 ml-auto">

                        {/* Theme toggle (topbar shortcut for collapsed sidebar) */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-lg transition-colors border ${topbarBtnHoverClass}`}
                            style={topbarBtnStyle}
                            title={isDark ? "Light mode" : "Dark mode"}
                        >
                            {isDark
                                ? <Sun className="w-4 h-4 text-amber-400" />
                                : <Moon className="w-4 h-4" />
                            }
                        </button>

                        {/* Bell */}
                        <button
                            className={`relative p-2 rounded-lg transition-colors ${topbarBtnHoverClass}`}
                            style={{ color: "var(--db-text-secondary)" }}
                        >
                            <Bell className="w-4 h-4" />
                            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
                        </button>

                        {/* Role badge */}
                        <span
                            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
                            style={{ background: isAdmin ? "#4338CA" : "var(--gradient-hero)" }}
                        >
                            <RoleIcon className="w-3 h-3" />
                            {config.label}
                        </span>

                        {/* Logout */}
                        <button
                            onClick={handleLogout}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-colors ${topbarBtnHoverClass}`}
                            style={topbarBtnStyle}
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </header>

                {/* Scrollable content */}
                <main className="flex-1 overflow-y-auto">
                    <div key={activeTab} className="db-content-enter p-6 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
