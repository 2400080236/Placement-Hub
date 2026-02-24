import { useState, useEffect } from "react";
import AddUserDialog from "@/components/AddUserDialog";
import UserDetailsDialog from "@/components/UserDetailsDialog";
import { storage } from "@/services/storage";
import { toast } from "sonner";
import {
  Users, Building2, GraduationCap, UserCheck, BriefcaseIcon,
  Settings, Shield, BarChart3, Plus, Eye, Edit, Trash2,
  Activity, CheckCircle, Clock, AlertCircle, TrendingUp
} from "lucide-react";

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="db-stat-card" style={{ borderLeftColor: color }}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs mb-1" style={{ color: "var(--db-text-secondary)" }}>{label}</p>
        <p className="text-2xl font-bold" style={{ color: "var(--db-text-primary)" }}>{value}</p>
      </div>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
    </div>
  </div>
);


const AdminDashboard = ({ activeTab = "dashboard", onTabChange }) => {
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDetailsOpen, setUserDetailsOpen] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => { setUsers(storage.getUsers()); }, []);

  const handleDeleteUser = (userId) => {
    if (confirm("Are you sure you want to delete this user?")) {
      storage.deleteUser(userId);
      setUsers(storage.getUsers());
      toast.success("User deleted successfully");
    }
  };

  const systemStats = [
    { label: "Total Students", value: "1,247", icon: GraduationCap, color: "#4338CA" },
    { label: "Active Employers", value: "89", icon: Building2, color: "#0891B2" },
    { label: "Job Postings", value: "156", icon: BriefcaseIcon, color: "#D97706" },
    { label: "Successful Placements", value: "342", icon: UserCheck, color: "#059669" },
  ];

  const recentActivity = [
    { id: 1, type: "job_posted", user: "TechCorp Inc.", action: "posted a new job", time: "2h ago" },
    { id: 2, type: "student_registered", user: "Amit Kumar", action: "registered as student", time: "4h ago" },
    { id: 3, type: "application_submitted", user: "Priya Sharma", action: "applied for Software Engineer", time: "6h ago" },
    { id: 4, type: "employer_verified", user: "InnovateLabs", action: "employer account verified", time: "8h ago" },
  ];

  const activityIconConfig = {
    job_posted: { icon: BriefcaseIcon, color: "#4338CA" },
    student_registered: { icon: GraduationCap, color: "#059669" },
    application_submitted: { icon: UserCheck, color: "#D97706" },
    employer_verified: { icon: Building2, color: "#0891B2" },
  };

  /* ─── Users tab ─── */
  const renderUsers = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold" style={{ color: "var(--db-text-primary)" }}>User Management</h2>
        <button className="db-btn-primary text-sm" onClick={() => setAddUserOpen(true)}
          style={{ background: "linear-gradient(135deg, #3730A3, #6366F1)" }}>
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>
      <div className="space-y-3">
        {users.map(user => (
          <div key={user.id} className="db-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: "var(--db-admin-banner)" }}
                >
                  {user.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--db-text-primary)" }}>{user.name}</p>
                  <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{user.department || user.company || user.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="db-badge-role">{user.role}</span>
                    <span className="db-badge-success">Active</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg transition-colors"
                  style={{ color: "var(--db-text-muted)" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#4338CA"; e.currentTarget.style.background = "rgba(67,56,202,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--db-text-muted)"; e.currentTarget.style.background = ""; }}
                  onClick={() => { setSelectedUser(user); setUserDetailsOpen(true); }}
                  title="View"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-lg transition-colors"
                  style={{ color: "var(--db-text-muted)" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "var(--db-text-primary)"; e.currentTarget.style.background = "var(--db-nav-hover-bg)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--db-text-muted)"; e.currentTarget.style.background = ""; }}
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-lg transition-colors"
                  style={{ color: "var(--db-text-muted)" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#DC2626"; e.currentTarget.style.background = "rgba(220,38,38,0.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--db-text-muted)"; e.currentTarget.style.background = ""; }}
                  onClick={() => handleDeleteUser(user.id)}
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="mt-2 pt-2" style={{ borderTop: "1px solid var(--db-divider)" }}>
              <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  /* ─── Activity tab ─── */
  const renderActivity = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold" style={{ color: "var(--db-text-primary)" }}>Activity Log</h2>
      <div className="db-card overflow-hidden">
        {recentActivity.map((activity, idx) => {
          const cfg = activityIconConfig[activity.type] || { icon: Users, color: "#64748B" };
          const Icon = cfg.icon;
          return (
            <div key={activity.id} className="flex items-start gap-3 p-4"
              style={{ borderBottom: idx < recentActivity.length - 1 ? "1px solid var(--db-divider)" : "none" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${cfg.color}18` }}>
                <Icon className="w-4 h-4" style={{ color: cfg.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm" style={{ color: "var(--db-text-secondary)" }}>
                  <span className="font-medium" style={{ color: "var(--db-text-primary)" }}>{activity.user}</span>{" "}
                  {activity.action}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--db-text-muted)" }}>{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  /* ─── Dashboard tab ─── */
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Admin control center banner */}
      <div className="db-hero-banner-admin">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-white/70" />
            <span className="text-xs text-white/60 font-medium uppercase tracking-widest">Control Center</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-white/75 text-sm mb-4">
            Manage the entire placement system, users, and monitor performance.
          </p>
          <div className="flex gap-3">
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" /> System Settings
            </button>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors"
            >
              <BarChart3 className="w-3.5 h-3.5" /> Analytics
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-28 translate-x-28" />
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {systemStats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User management preview */}
        <div className="lg:col-span-2 space-y-4">
          {renderUsers()}
          <button
            className="db-btn-outline w-full justify-center text-sm py-2"
            onClick={() => onTabChange && onTabChange("users")}
          >
            View All Users
          </button>
        </div>

        {/* Activity preview */}
        <div className="space-y-4">
          {renderActivity()}
          <button
            className="db-btn-outline w-full justify-center text-sm py-2"
            onClick={() => onTabChange && onTabChange("activity")}
          >
            View All Activity
          </button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="db-card p-5">
        <h3 className="text-base font-bold mb-4" style={{ color: "var(--db-text-primary)" }}>Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: Shield, title: "Manage Permissions", desc: "Configure user roles and access", color: "#4338CA" },
            { icon: BarChart3, title: "Generate Reports", desc: "Placement statistics and analytics", color: "#4338CA" },
            { icon: Settings, title: "System Configuration", desc: "Update system settings", color: "#4338CA" },
          ].map(({ icon: Icon, title, desc, color }) => (
            <button
              key={title}
              className="db-btn-outline justify-start h-auto p-4 text-left"
              style={{ flexDirection: "row", alignItems: "center", display: "flex" }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mr-3"
                style={{ background: "rgba(67,56,202,0.1)" }}>
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--db-text-primary)" }}>{title}</p>
                <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "users": return renderUsers();
      case "activity": return renderActivity();
      default: return renderDashboard();
    }
  };

  return (
    <div>
      {renderContent()}
      <AddUserDialog open={addUserOpen} onOpenChange={setAddUserOpen} />
      <UserDetailsDialog user={selectedUser} open={userDetailsOpen} onOpenChange={setUserDetailsOpen} />
    </div>
  );
};

export default AdminDashboard;
